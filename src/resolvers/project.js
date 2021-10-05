require('dotenv').config()
const models = require('../models')
import { paginate, paginateResults, startEndDatesOfWeeks, createWhereFilter, getClientId } from "../utils/common";
import _ from 'lodash';
import moment from 'moment';
import { ApolloError, UserInputError } from "apollo-server";
import { Op } from "sequelize";

const getProject = async (root, { id }) => {
    try {
        const project = await models.Project.findByPk(id, {
            include: [
                {
                    model: models.BusinessUnit,
                    as: 'businessUnit',
                    required: false,
                },
                {
                    model: models.BusinessUnit,
                    as: 'impactedBusinessUnits',
                    required: false,
                },
                {
                    model: models.User,
                    as: 'changeLeader',
                    required: false,
                },
                {
                    model: models.ProjectPhase,
                    as: 'projectPhases',
                    required: false,
                },
                {
                    model: models.ProjectForecast,
                    as: 'projectForecasts',
                    required: false,
                    include: {
                        model: models.BusinessUnit,
                        as: 'businessUnit',
                        required: false,

                    }
                }
            ]
        });

        return project;
    } catch (error) {
        console.log(error);
        throw new Error(error.message)
    }
}

const getProjectHeatMap = async (root, { id }, { user }) => {
    try {
        const project = await models.Project.findByPk(id);
        if (!project) {
            throw new UserInputError(`no record found for the id: ${id}`)
        }
        const projectWithForecasts = await models.Project.findByPk(id, {
            include: [
                {
                    model: models.BusinessUnit,
                    as: 'businessUnit',
                    required: false,
                    include: {
                        model: models.ProjectForecast,
                        as: 'forecasts',
                        required: false,
                        where: {
                            projectId: { [Op.col]: "Project.id" },
                        }
                    },
                },
                {
                    model: models.BusinessUnit,
                    as: 'impactedBusinessUnits',
                    required: false,
                    include: {
                        model: models.ProjectForecast,
                        as: 'forecasts',
                        required: false,
                        where: {
                            projectId: { [Op.col]: "Project.id" },
                        }
                    },
                },
            ],
            order: [
                [{ model: models.BusinessUnit, as: 'businessUnit' }, { model: models.ProjectForecast, as: 'forecasts' }, 'startDate', 'ASC'],
                [{ model: models.BusinessUnit, as: 'impactedBusinessUnits' }, { model: models.ProjectForecast, as: 'forecasts' }, 'startDate', 'ASC'],
            ],
            distinct: true,
        });

        return projectWithForecasts;
    } catch (error) {
        if (error.name === "UserInputError")
            throw new UserInputError(error.message)

        console.log(error);
        throw new Error(error.message)
    }
}

const getProjectForecastsByBu = async (root, { startDate, endDate }, { user }) => {
    try {
        const projectWithForecasts = await models.ProjectForecast.findAll({
            attributes: [
                [models.sequelize.fn('sum', models.sequelize.literal(`CASE WHEN "ProjectForecast"."risk" = 'H' THEN 1 ELSE 0 END`)), 'high_risk'],
                [models.sequelize.fn('sum', models.sequelize.literal(`CASE WHEN "ProjectForecast"."risk" = 'L' THEN 1 ELSE 0 END`)), 'medium_risk'],
                [models.sequelize.fn('sum', models.sequelize.literal(`CASE WHEN "ProjectForecast"."risk" = 'M' THEN 1 ELSE 0 END`)), 'low_risk'],
            ],
            include: [
                {
                    model: models.BusinessUnit,
                    as: "businessUnit",
                    attributes: ["id", "name"],
                    include: []
                }
            ],
            group: ['businessUnit.id'],
            where: {
                startDate: {
                    [Op.gte]: startDate,
                },
                endDate: {
                    [Op.lte]: endDate,
                },
                clientId: getClientId(user),
            },
            raw: true,
            nest: true,
        });

        return projectWithForecasts;
    } catch (error) {
        if (error.name === "UserInputError")
            throw new UserInputError(error.message)

        console.log(error);
        throw new Error(error.message)
    }
}

const getProjectForecastsByProjectDriver = async (root, { startDate, endDate }, { user }) => {
    try {
        const loggedInUser = user;
        const projectWithForecasts = await models.ProjectForecast.findAll({
            attributes: [
                [models.sequelize.fn('sum', models.sequelize.literal(`CASE WHEN "ProjectForecast"."risk" = 'H' THEN 1 ELSE 0 END`)), 'high_risk'],
                [models.sequelize.fn('sum', models.sequelize.literal(`CASE WHEN "ProjectForecast"."risk" = 'L' THEN 1 ELSE 0 END`)), 'medium_risk'],
                [models.sequelize.fn('sum', models.sequelize.literal(`CASE WHEN "ProjectForecast"."risk" = 'M' THEN 1 ELSE 0 END`)), 'low_risk'],
            ],
            include: [
                {
                    model: models.Project,
                    as: "project",
                    required: true,
                    attributes: ["projectDriver"],
                    include: []
                }
            ],
            group: ['project.projectDriver'],
            where: {
                startDate: {
                    [Op.gte]: startDate,
                },
                endDate: {
                    [Op.lte]: endDate,
                },
                clientId: getClientId(loggedInUser),
            },
            raw: true,
            nest: true,
        });

        const transformedForecasts = projectWithForecasts.map(projectWithForecast => ({
            high_risk: projectWithForecast.high_risk,
            medium_risk: projectWithForecast.medium_risk,
            low_risk: projectWithForecast.low_risk,
            projectDriver: projectWithForecast.project.projectDriver,
        }))

        return transformedForecasts;
    } catch (error) {
        if (error.name === "UserInputError")
            throw new UserInputError(error.message)

        console.log(error);
        throw new Error(error.message)
    }
}

const getAllProjects = async (root, { page = 1, perPage = 10, sortField = "id", sortOrder = "DESC", filter }, { user }) => {
    console.log("user:", JSON.parse(JSON.stringify(user)), "getClientId: ", getClientId(user))
    const default_search_fields = ["name"];
    const where_filter = createWhereFilter(filter, default_search_fields);
    if (filter && filter.endDate__gte) {
        where_filter.endDate = {
            [Op.gte]: filter.endDate__gte,
        }

        delete where_filter.endDate__gte;
    }

    where_filter.clientId = getClientId(user);

    try {
        const projects = await models.Project.findAndCountAll(
            paginate(
                {
                    where: where_filter,
                    include: {
                        model: models.User,
                        as: 'changeLeader',
                        required: false,
                    },
                },
                { page, perPage },
                {
                    sortField: sortField,
                    sortOrder: sortOrder,
                },
            )
        );

        return paginateResults(projects.rows, projects.count);
    } catch (error) {
        console.log(error);
        throw new Error(error.message)
    }
}

const getAllProjectsHeatMap = async (root, { page = 1, perPage = 10, sortField = "startDate", sortOrder = "ASC", filter }, { user }) => {
    const default_search_fields = ["name"];
    const where_filter = createWhereFilter(filter, default_search_fields);
    const impacted_bu_where_filter = {};
    if (filter && filter.endDate__gte) {
        where_filter.endDate = {
            [Op.gte]: filter.endDate__gte,
        }

        delete where_filter.endDate__gte;
    }

    if (filter && filter.businessUnitId) {
        impacted_bu_where_filter.id = {
            [Op.or]: filter.businessUnitId,
        }

        // delete where_filter.impactedBusinessUnitIds;
    }

    where_filter.clientId = getClientId(user);

    const offset = ((page - 1) * perPage);
    const limit = perPage;

    try {
        const projects = await models.Project.findAndCountAll(
            {
                where: where_filter,
                include: [
                    {
                        model: models.BusinessUnit,
                        as: 'businessUnit',
                        required: false,
                        include: {
                            model: models.ProjectForecast,
                            as: 'forecasts',
                            required: false,
                            where: {
                                projectId: { [Op.col]: "Project.id" },
                            }
                        },
                    },
                    {
                        model: models.BusinessUnit,
                        as: 'impactedBusinessUnits',
                        required: false,
                        // where: impacted_bu_where_filter,
                        include: {
                            model: models.ProjectForecast,
                            as: 'forecasts',
                            required: false,
                            where: {
                                projectId: { [Op.col]: "Project.id" },
                            }
                        },
                    },
                    {
                        model: models.ChangeAssessment,
                        as: 'changeAssessments',
                        required: false,
                        include: {
                            model: models.ChangeAssessmentValue,
                            as: "changeAssessmentValues",
                            required: false,
                            include: [
                                {
                                    model: models.AssessmentType,
                                    as: "assessmentType",
                                    required: false,
                                },
                                {
                                    model: models.AssessmentSubType,
                                    as: "assessmentSubType",
                                    required: false,
                                },
                                {
                                    model: models.AssessmentValue,
                                    as: "assessmentValue",
                                    required: false,
                                },
                            ]
                        },
                    },
                ],
                order: [
                    [{ model: models.BusinessUnit, as: 'businessUnit' }, { model: models.ProjectForecast, as: 'forecasts' }, sortField, sortOrder],
                    [{ model: models.BusinessUnit, as: 'impactedBusinessUnits' }, { model: models.ProjectForecast, as: 'forecasts' }, sortField, sortOrder],
                ],
                distinct: true,
                offset,
                limit,
            },
        );


        if (projects.rows && projects.rows.length) {
            projects.rows.forEach((project, projectIndex) => {
                if (project.changeAssessments && project.changeAssessments.length) {
                    project.changeAssessments.forEach((changeAssessment, changeAssessmentIndex) => {
                        projects.rows[projectIndex].changeAssessments[changeAssessmentIndex] = transformChangeAssessment(changeAssessment);
                    });
                }
            })
        }

        return paginateResults(projects.rows, projects.count);
    } catch (error) {
        console.log(error);
        throw new Error(error.message)
    }
}

const transformChangeAssessment = (changeAssessment) => {
    const overallChangeImpacts = changeAssessment
        .changeAssessmentValues
        .filter(
            changeAssessmentValue => (
                changeAssessmentValue.assessmentSubTypeId >= 1 &&
                changeAssessmentValue.assessmentSubTypeId <= 48 &&
                changeAssessmentValue.assessmentSubTypeId != 6 &&
                changeAssessmentValue.assessmentSubTypeId != 20
            )
        );

    const overallChangeImpactValue = overallChangeImpacts.reduce((a, { assessmentValue: { rating } }) => a + rating, 0);

    const changeManagementImpacts = overallChangeImpacts.filter(overallChangeImpact => overallChangeImpact.assessmentSectionId === 4);

    const scaleEffortValues = overallChangeImpacts.filter(overallChangeImpact => overallChangeImpact.assessmentSubType.name === "Rating - Scale/Effort");
    const overallChangeMgtImpactValue1 = scaleEffortValues.reduce((a, { assessmentValue: { rating } }) => a + rating, 0);

    const challengeValues = overallChangeImpacts.filter(overallChangeImpact => overallChangeImpact.assessmentSubType.name === "Rating - Challenge");
    const overallChangeMgtImpactValue2 = challengeValues.reduce((a, { assessmentValue: { rating } }) => a + rating, 0);

    const overallChangeMgtImpactValues = [overallChangeMgtImpactValue1, overallChangeMgtImpactValue2]

    return {
        id: changeAssessment.id,
        projectId: changeAssessment.projectId,
        project: changeAssessment.project,
        businessUnitId: changeAssessment.businessUnitId,
        overallChangeImpactValue: overallChangeImpactValue,
        changeManagementImpacts: changeManagementImpacts,
        overallChangeMgtImpactValues: overallChangeMgtImpactValues,
        q1: changeAssessment.q1,
        q2: changeAssessment.q2,
        q3: changeAssessment.q3,
        q4: changeAssessment.q4,
        createdAt: changeAssessment.createdAt,
        updatedAt: changeAssessment.updatedAt,
    };
}

const createProject = async (root, { name, businessUnitId, impactedBusinessUnits, projectSponsor, businessOwner, projectDriver, startDate, endDate, changeLeaderId, status = true, projectPhases, projectForecasts }, { user }) => {
    try {
        const loggedInUser = user;
        const createdProject = await models.sequelize.transaction(async (t) => {

            const project = await models.Project.create({
                name,
                businessUnitId,
                projectSponsor,
                businessOwner,
                projectDriver,
                startDate,
                endDate,
                status,
                changeLeaderId,
                clientId: getClientId(loggedInUser),
            }, { transaction: t });

            if (impactedBusinessUnits)
                await project.setImpactedBusinessUnits(impactedBusinessUnits, { transaction: t });

            const projectPhasesWithRelation = projectPhases ? projectPhases.map(projectPhase => ({
                projectId: project.id,
                name: projectPhase.name,
                startDate: projectPhase.startDate,
                endDate: projectPhase.endDate,
            })) : null;

            if (projectPhasesWithRelation)
                await models.ProjectPhase.bulkCreate(projectPhasesWithRelation, { transaction: t });

            const weeks = startEndDatesOfWeeks(moment(startDate), moment(endDate));

            if (projectForecasts) {
                let projectForecastsWithRelation = [];
                for (let i = 0; i < projectForecasts.length; i++) {
                    if (!projectForecasts[i].risk) {
                        throw new UserInputError(`project forecast details not found for the week: ${i + 1}`)
                    }

                    projectForecastsWithRelation[i] = {
                        projectId: project.id,
                        businessUnitId: projectForecasts[i].businessUnitId,
                        week: projectForecasts[i].week,
                        startDate: projectForecasts[i].startDate,
                        endDate: projectForecasts[i].endDate,
                        risk: projectForecasts[i].risk,
                        clientId: getClientId(loggedInUser),
                    }
                }

                if (projectForecastsWithRelation)
                    await models.ProjectForecast.bulkCreate(projectForecastsWithRelation, { transaction: t });
            }

            return project;
        });

        // If the execution reaches this line, the transaction has been committed successfully
        // `result` is whatever was returned from the transaction callback (the `project`, in this case)
        return await getProject(null, { id: createdProject.id });


    } catch (error) {
        // If the execution reaches this line, an error occurred.
        // The transaction has already been rolled back automatically by Sequelize!

        if (error.name === "UserInputError")
            throw new UserInputError(error.message)

        console.log(error);
        throw new Error(error.message)
    }
}

const updateProject = async (root, { id, name, businessUnitId, impactedBusinessUnits, projectSponsor, businessOwner, projectDriver, startDate, endDate, status = true, changeLeaderId, projectPhases, projectForecasts }, { user }) => {

    // validate existence of record for the provided ID
    const project = await models.Project.findByPk(id);
    if (!project) {
        throw new UserInputError(`no record found for the id: ${id}`)
    }

    // update the record if no error found
    try {
        const loggedInUser = user;
        const updatedProject = await models.sequelize.transaction(async (t) => {

            await models.Project.update(
                {
                    name,
                    businessUnitId,
                    projectSponsor,
                    businessOwner,
                    projectDriver,
                    startDate,
                    endDate,
                    status,
                    changeLeaderId,
                },
                {
                    transaction: t,
                    where: { id: id },
                    returning: true,
                    plain: true
                }
            );
            const project = await getProject(null, { id: id });

            if (impactedBusinessUnits)
                await project.setImpactedBusinessUnits(impactedBusinessUnits, { transaction: t });

            const projectPhaseIds = _.map(project.projectPhases, 'id');
            const projectForecastIds = _.map(project.projectForecasts, 'id');

            // remove all the associated values
            if (projectPhaseIds)
                models.ProjectPhase.destroy({ transaction: t, where: { id: projectPhaseIds }, });

            if (projectForecastIds)
                models.ProjectForecast.destroy({ transaction: t, where: { id: projectForecastIds }, });

            const projectPhasesWithRelation = projectPhases ? projectPhases.map(projectPhase => ({
                projectId: project.id,
                name: projectPhase.name,
                startDate: projectPhase.startDate,
                endDate: projectPhase.endDate
            })) : null;

            const projectForecastsWithRelation = projectForecasts ? projectForecasts.map(projectForecast => ({
                projectId: project.id,
                businessUnitId: projectForecast.businessUnitId,
                name: projectForecast.name,
                week: projectForecast.week,
                startDate: projectForecast.startDate,
                endDate: projectForecast.endDate,
                risk: projectForecast.risk,
                clientId: getClientId(loggedInUser),
            })) : null;

            if (projectPhasesWithRelation)
                await models.ProjectPhase.bulkCreate(projectPhasesWithRelation, { transaction: t });

            if (projectForecastsWithRelation)
                await models.ProjectForecast.bulkCreate(projectForecastsWithRelation, { transaction: t });

            return project;
        });

        return await getProject(null, { id: id });

    } catch (error) {
        console.log(error);
        throw new Error(error.message)
    }
}

const deleteProject = async (root, { id }) => {
    const project = await models.Project.findByPk(id);
    if (!project) {
        throw new UserInputError(`no record found for the id: ${id}`)
    }
    try {
        const project = await models.Project.destroy({ where: { id } })

        return project;
    } catch (error) {
        console.log(error);
        throw new Error(error.message)
    }
}

export default {
    Query: {
        project: getProject,
        allProjects: getAllProjects,
        allProjectsHeatMap: getAllProjectsHeatMap,
        projectHeatMap: getProjectHeatMap,
        projectForecastsByBu: getProjectForecastsByBu,
        projectForecastsByProjectDriver: getProjectForecastsByProjectDriver,
    },
    Mutation: {
        createProject: createProject,
        updateProject: updateProject,
        deleteProject: deleteProject
    }
}
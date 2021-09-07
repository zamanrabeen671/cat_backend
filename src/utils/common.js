require('dotenv').config()
import models from "../models";
import { Op } from "sequelize";
import nodemailer from "nodemailer";

export const paginate = (query, { page, perPage }, { sortField, sortOrder }) => {
    const offset = ((page - 1) * perPage);
    const limit = perPage;

    return {
        ...query,
        offset,
        limit,
        order: [
            [sortField, sortOrder],
        ],

    };
};

export const paginateWithMultiOrdering = (query, { page, perPage }, order) => {
    const offset = ((page - 1) * perPage);
    const limit = perPage;

    return {
        ...query,
        offset,
        limit,
        order,
    };
};

export const paginateResults = (items, totalCount) => {
    return {
        items,
        totalCount,
    };
};

export const hasPermissions = async (user_id, args = {}) => {
    let wheres = [];
    let cond = { where: {} };

    if (args.search) {
        if (args.name) {
            wheres.push({ name: { [Op.substring]: args.name } });
        }
        if (args.resource) {
            wheres.push({ resource: { [Op.substring]: args.resource } });
        }
        if (args.action) {
            wheres.push({ action: { [Op.substring]: args.action } });
        }
    } else {
        if (args.name) wheres.push({ name: args.name });
        if (args.resource) wheres.push({ resource: args.resource });
        if (args.action) wheres.push({ action: args.action });
    }

    if (wheres.length >= 1) {
        cond.where = {
            [Op.and]: wheres,
        };
    }
    let perms = await models.Permission.findAll({
        ...cond,
        include:
        {
            model: models.Role,
            as: 'roles',
            required: true,
            include: {
                model: models.User,
                as: 'users',
                required: true,
                where: { id: user_id }
            },
        }
    });

    return perms;
};

export const userPermissions = async (user_id) => {
    let perms = await models.Permission.findAll({
        include:
        {
            model: models.Role,
            as: 'roles',
            required: true,
            include: {
                model: models.User,
                as: 'users',
                required: true,
                where: { id: user_id }
            },
        }
    });

    return perms;
};

export const startEndDatesOfWeeks = (startDate, endDate) => {
    let weeks = [];
    let tempStartDate = startDate.clone();

    let startDateOfWeek = tempStartDate.startOf('isoWeek').clone();
    let endDateOfWeek = tempStartDate.endOf('isoWeek').clone();

    if (startDate > startDateOfWeek) {
        startDateOfWeek = startDate;
    }

    weeks.push({
        startDate: startDateOfWeek.format("YYYY-MM-DD"),
        endDate: endDateOfWeek.format("YYYY-MM-DD"),
    });

    while (endDate.isAfter(endDateOfWeek)) {
        startDateOfWeek = tempStartDate.add(1, 'weeks').startOf('isoWeek').clone();
        endDateOfWeek = tempStartDate.endOf('isoWeek').clone();

        if (endDate < endDateOfWeek) {
            endDateOfWeek = endDate;
        }

        weeks.push({
            startDate: startDateOfWeek.format("YYYY-MM-DD"),
            endDate: endDateOfWeek.format("YYYY-MM-DD"),
        });
    }

    return weeks;
}

/**
 * 
 * @param {*} filter 
 * @returns 
 */
export const createSearchableWhereFilter = (filter, default_search_fields) => {
    let where_filter = {};
    // create query with filter

    if (filter && "q" in filter) {
        const fields = "search_fields" in filter ? filter.search_fields : default_search_fields;
        if (fields) {
            where_filter[Op.or] = fields.map((field) => {
                let obj = {};

                // iLike is the postgres Op  
                obj[field] = { [Op.iLike]: `%${filter.q}%` };
                return obj;
            });
        }
    }


    // return the where filter object
    return where_filter;
};

/**
 * 
 * @param {*} filter 
 * @param {*} default_search_fields 
 * @returns 
 */
export const createWhereFilter = (filter, default_search_fields) => {
    let formatted_filter = {};
    if (filter) {
        const searchable_filter = createSearchableWhereFilter(filter, default_search_fields);
        const excludeIds = filter && filter.excludeIds ? { "id": { [Op.not]: filter.excludeIds } } : null;

        delete filter.excludeIds;
        delete filter.q;
        delete filter.search_fields;
        formatted_filter = {
            ...filter,
            ...searchable_filter,
            ...excludeIds,
        }
    }

    return formatted_filter;
}

/**
 * 
 * @param {*} user 
 * @returns 
 */
export const getClientId = (user) => {
    return user.isCustomerAdmin ? user.id : user.customerAdminId;
}

export const sendMail = async ({ to, subject, text, html }) => {
    try {
        // create reusable transporter object using the default SMTP transport
        const transporter = nodemailer.createTransport({
            host: process.env.MAIL_HOST,
            port: 465,
            requireTLS: true,
            secure: true, // true for 465, false for other ports
            auth: {
                user: process.env.MAIL_USERNAME, // generated ethereal user
                pass: process.env.MAIL_PASSWORD, // generated ethereal password
            },
            tls: {
                rejectUnauthorized: false
            }
        });

        // send mail with defined transport object
        let info = await transporter.sendMail({
            from: process.env.MAIL_USERNAME, // sender address
            to, // list of receivers
            subject, // Subject line
            text, // plain text body
            html, // html body
        });

        console.log("Message sent: %s", info.messageId);

        // Preview only available when sending through an Ethereal account
        console.log("Preview URL: %s", nodemailer.getTestMessageUrl(info));
    } catch (error) {
        console.log(error)
    }
}
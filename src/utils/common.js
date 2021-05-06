import models from "../models";
import { Op } from "sequelize";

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

export const paginateResults = (items, totalCount) => {
    return {
        items,
        totalCount,
    };
};

export const hasPermissions = async (user_id, args = {}) => {
    let guard = this;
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
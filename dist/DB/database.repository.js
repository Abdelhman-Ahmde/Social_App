"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.DatabaseRepository = void 0;
class DatabaseRepository {
    model;
    constructor(model) {
        this.model = model;
    }
    //find one
    async findOne({ filter, select, options }) {
        const doc = this.model.findOne(filter).select(select || "");
        if (options?.populate) {
            doc.populate(options.populate);
        }
        return await doc.exec();
    }
    //find by id
    async findById({ id, select, options }) {
        const doc = this.model.findById(id).select(select || "");
        if (options?.populate) {
            doc.populate(options.populate);
        }
        return await doc.exec();
    }
    //find
    async find({ filter, select, options }) {
        const doc = this.model.find(filter).select(select || "");
        if (options?.populate) {
            doc.populate(options.populate);
        }
        if (options?.skip) {
            doc.skip(options.skip);
        }
        if (options?.limit) {
            doc.limit(options.limit);
        }
        if (options?.sort) {
            doc.sort(options.sort);
        }
        return await doc.exec();
    }
    //create
    async create({ data, option }) {
        return await this.model.create(data, option);
    }
    //update
    async updateOne({ filter, update, options }) {
        return await this.model.updateOne(filter, { ...update, $set: { __v: 1 } }, options);
    }
    //find one and update
    async findOneAndUpdate({ filter, update, options = { new: true } }) {
        if (Array.isArray(update)) {
            update.push({ $set: { __v: { $add: ["$__v", 1] } } });
            return await this.model.findOneAndUpdate(filter, update, { ...options });
        }
        return await this.model.findOneAndUpdate(filter, update, {
            ...options,
            $set: { __v: 1 }
        });
    }
}
exports.DatabaseRepository = DatabaseRepository;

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
    //create
    async create({ data, option }) {
        return await this.model.create(data, option);
    }
    //update
    async updateOne({ filter, update, options }) {
        return await this.model.updateOne(filter, { ...update, $set: { __v: 1 } }, options);
    }
}
exports.DatabaseRepository = DatabaseRepository;

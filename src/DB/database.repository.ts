import {
    Model,
    QueryFilter,
    QueryOptions,
    PopulateOptions,
    ProjectionType,
    CreateOptions,
    DeepPartial,
    ApplyBasicCreateCasting,
    Require_id,
    UpdateQuery,
    MongooseUpdateQueryOptions,
    UpdateWriteOpResult,
} from "mongoose";

export abstract class DatabaseRepository<TDocument> {
    constructor(protected readonly model: Model<TDocument>) { }
    //find one
    async findOne({ filter, select, options }: {
        filter?: QueryFilter<TDocument>,
        select?: ProjectionType<TDocument>,
        options?: QueryOptions<TDocument>
    }) {
        const doc = this.model.findOne(filter).select(select || "");
        if (options?.populate) {
            doc.populate(options.populate as PopulateOptions[]);
        }
        return await doc.exec();
    }
    //find by id
    async findById({ id, select, options }: {
        id: string,
        select?: ProjectionType<TDocument>,
        options?: QueryOptions<TDocument>
    }) {
        const doc = this.model.findById(id).select(select || "");
        if (options?.populate) {
            doc.populate(options.populate as PopulateOptions[]);
        }
        return await doc.exec();
    }
    //create
    async create({ data, option }: {
        data: Array<DeepPartial<ApplyBasicCreateCasting<Require_id<TDocument>>>>,
        option?: CreateOptions | undefined
    }): Promise<TDocument[]> {
        return await this.model.create(data, option);
    }
    //update
    async updateOne({ filter, update, options }: {
        filter: QueryFilter<TDocument>,
        update: UpdateQuery<TDocument>,
        options?: MongooseUpdateQueryOptions<TDocument>
    }):Promise<UpdateWriteOpResult> {
        return await this.model.updateOne(filter, {...update ,$set:{__v: 1}}, options);
    }
    


}
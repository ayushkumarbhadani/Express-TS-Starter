import { Model, QueryFilter, SortOrder, UpdateQuery } from "mongoose";

export abstract class BaseRepository<T> {
  constructor(protected readonly model: Model<T>) {}

  protected async paginate({
    filter = {},
    page,
    limit,
    sort,
  }: {
    filter?: QueryFilter<T>;
    page: number;
    limit: number;
    sort?: Record<string, SortOrder>;
  }) {
    const skip = (page - 1) * limit;

    const [data, total] = await Promise.all([
      this.model.find(filter).sort(sort).skip(skip).limit(limit),

      this.model.countDocuments(filter),
    ]);

    return {
      data,
      total,
    };
  }

  create(data: Partial<T>) {
    return this.model.create(data);
  }

  findById(id: string) {
    return this.model.findById(id);
  }

  findOne(filter: QueryFilter<T>) {
    return this.model.findOne(filter);
  }

  updateById(id: string, update: UpdateQuery<T>) {
    return this.model.findByIdAndUpdate(id, update, {
      new: true,
      runValidators: true,
    });
  }

  deleteById(id: string) {
    return this.model.findByIdAndDelete(id);
  }

  count(filter: QueryFilter<T> = {}) {
    return this.model.countDocuments(filter);
  }
}

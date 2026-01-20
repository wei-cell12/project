// 自定义数据库操作封装
class CustomDB {
  constructor(db) {
    this.db = db;
    this._ = db.command;
  }

  // 添加数据
  async add(options) {
    const { dbName, dataJson } = options;
    const collection = this.db.collection(dbName);
    const result = await collection.add(dataJson);
    return {
      id: result.id,
      code: 0,
      msg: '添加成功'
    };
  }

  // 更新数据（根据ID）
  async updateById(options) {
    const { dbName, id, dataJson } = options;
    const collection = this.db.collection(dbName);
    const result = await collection.doc(id).update(dataJson);
    return {
      num: result.updated,
      code: 0,
      msg: '更新成功'
    };
  }

  // 删除数据（根据ID）
  async deleteById(options) {
    const { dbName, id } = options;
    const collection = this.db.collection(dbName);
    const result = await collection.doc(id).remove();
    return {
      num: result.deleted,
      code: 0,
      msg: '删除成功'
    };
  }

  // 查询数据（根据ID）
  async findById(options) {
    const { dbName, id, fieldJson } = options;
    const collection = this.db.collection(dbName);
    let query = collection.doc(id);
    if (fieldJson) {
      query = query.field(fieldJson);
    }
    const result = await query.get();
    return result.data[0] || null;
  }

  // 查询多条数据
  async select(options) {
    const { dbName, whereJson, fieldJson, pageIndex = 1, pageSize = 10, sortArr } = options;
    const collection = this.db.collection(dbName);
    let query = collection;

    // 应用查询条件
    if (whereJson) {
      query = query.where(whereJson);
    }

    // 应用字段过滤
    if (fieldJson) {
      query = query.field(fieldJson);
    }

    // 应用排序
    if (sortArr && sortArr.length > 0) {
      for (const sort of sortArr) {
        query = query.orderBy(sort.name, sort.type);
      }
    }

    // 应用分页
    const skip = (pageIndex - 1) * pageSize;
    const result = await query.skip(skip).limit(pageSize).get();

    // 计算总记录数
    let countResult;
    if (whereJson) {
      countResult = await collection.where(whereJson).count();
    } else {
      countResult = await collection.count();
    }

    return {
      rows: result.data,
      count: countResult.total,
      pageIndex,
      pageSize,
      code: 0,
      msg: '查询成功'
    };
  }

  // 获取表格数据（带分页和排序）
  async getTableData(options) {
    const { data, dbName } = options;
    const { pageIndex, pageSize, sortRule, formData, columns } = data;

    // 构建查询条件
    let whereJson = {};
    if (formData && columns) {
      for (const column of columns) {
        if (column.visible && column.filterable && formData[column.prop] !== undefined && formData[column.prop] !== null) {
          if (column.searchType === 'like') {
            whereJson[column.prop] = this._.regexp(new RegExp(formData[column.prop]));
          } else if (column.searchType === 'between') {
            whereJson[column.prop] = this._.gte(formData[column.prop][0]).and(this._.lte(formData[column.prop][1]));
          } else {
            whereJson[column.prop] = formData[column.prop];
          }
        }
      }
    }

    // 构建排序规则
    let sortArr = [];
    if (sortRule && sortRule.length > 0) {
      for (const sort of sortRule) {
        sortArr.push({
          name: sort.prop,
          type: sort.order
        });
      }
    }

    // 执行查询
    return this.select({
      dbName,
      whereJson,
      pageIndex,
      pageSize,
      sortArr
    });
  }
}

module.exports = CustomDB;
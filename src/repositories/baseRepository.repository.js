class BaseRepository {
    constructor(Model){
        this.Model = Model;
    }

    async create(data){
        return this.Model.create(data);
    }

    async findAll(){
        return this.Model.findAll()
    }

    async findById(id){
        return this.Model.findByPk(id);
    }

    async findOne(options){
        return this.Model.findOne(options);
    }

    async update(instance, data){
        return instance.update(data)
    }

    async delete(instance){
        return instance.destroy()
    }
}

module.exports = BaseRepository
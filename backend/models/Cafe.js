const {DataTypes} = require('sequelize')
const db = require('../db/conn')

const Cafe = db.define('cafe',{
    codCafe:{
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    tipo:{
        type: DataTypes.ENUM('Arabica','Robusta','Blend'),
        allowNull: false
    },
    peso:{
        type: DataTypes.FLOAT,
        allowNull: false
    },
    quantidade:{
        type: DataTypes.INTEGER,
        allowNull: false
    },
    preco:{
        type: DataTypes.DECIMAL(10,2),
        allowNull: false
    },
    idCliente:{
        type: DataTypes.INTEGER,
        allowNull: false,
        references:{
            key: 'codCliente',
            model: 'Cliente'
        }
    }
},{
    timestamps: false,
    tableName: 'Cafe'
})

module.exports = Cafe
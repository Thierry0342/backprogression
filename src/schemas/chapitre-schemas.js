const { DataTypes } = require("sequelize");
const sequelize = require("../data-access/database-connection");

const ChapitreSchemas = sequelize.define("Chapitre",{
      id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
      },
      matiereId:{
        type: DataTypes.INTEGER,
        allowNull: false,

      },  
        chapitre:{
          type : DataTypes.INTEGER,
          allowNull:false
        },
        contenue :{
          type :DataTypes.STRING,
          allowNull:false,
        },
        horaire:{
          type:DataTypes.INTEGER,
          allowNull:true
        },
        phase1: {
            type: DataTypes.BOOLEAN,
            allowNull: true,
          },
          phase2: {
            type: DataTypes.BOOLEAN,
            allowNull: true,
          },
          phase3: {
            type: DataTypes.BOOLEAN,
            allowNull: true,
          },
          phase4: {
            type: DataTypes.BOOLEAN,
            allowNull: true,
          },
        status:{
            type:DataTypes.BOOLEAN,
            allowNull:true
  
          }

        
});
module.exports = ChapitreSchemas;


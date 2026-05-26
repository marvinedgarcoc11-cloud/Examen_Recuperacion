import { DataTypes, Model, Optional } from 'sequelize';
import sequelize from '../database/connection';

interface DoctorAttributes {
  id: number;
  nombre: string;
  especialidad: string;
  telefono: string;
}

interface DoctorCreationAttributes extends Optional<DoctorAttributes, 'id'> {}

class Doctor extends Model<DoctorAttributes, DoctorCreationAttributes>
  implements DoctorAttributes {
  public id!: number;
  public nombre!: string;
  public especialidad!: string;
  public telefono!: string;
}

Doctor.init(
  {
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    nombre: { type: DataTypes.STRING(100), allowNull: false },
    especialidad: { type: DataTypes.STRING(100), allowNull: false },
    telefono: { type: DataTypes.STRING(20), allowNull: false },
  },
  {
    sequelize,
    tableName: 'doctores',
    timestamps: true,
  }
);

export default Doctor;
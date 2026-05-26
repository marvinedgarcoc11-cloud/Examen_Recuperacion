import { DataTypes, Model, Optional } from 'sequelize';
import sequelize from '../database/connection';
import Doctor from './Doctor';

export type EstadoCita = 'programada' | 'en curso' | 'finalizada';

interface CitaAttributes {
  id: number;
  paciente: string;
  fecha: Date;
  motivo: string;
  estado: EstadoCita;
  doctor_id: number;
}

interface CitaCreationAttributes extends Optional<CitaAttributes, 'id'> {}

class Cita extends Model<CitaAttributes, CitaCreationAttributes>
  implements CitaAttributes {
  public id!: number;
  public paciente!: string;
  public fecha!: Date;
  public motivo!: string;
  public estado!: EstadoCita;
  public doctor_id!: number;
}

Cita.init(
  {
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    paciente: { type: DataTypes.STRING(100), allowNull: false },
    fecha: { type: DataTypes.DATE, allowNull: false },
    motivo: { type: DataTypes.STRING(255), allowNull: false },
    estado: {
      type: DataTypes.ENUM('programada', 'en curso', 'finalizada'),
      allowNull: false,
      defaultValue: 'programada',
    },
    doctor_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: { model: 'doctores', key: 'id' },
    },
  },
  {
    sequelize,
    tableName: 'citas',
    timestamps: true,
  }
);

// Relación: una cita pertenece a un doctor
Cita.belongsTo(Doctor, { foreignKey: 'doctor_id', as: 'doctor' });
Doctor.hasMany(Cita, { foreignKey: 'doctor_id', as: 'citas' });

export default Cita;
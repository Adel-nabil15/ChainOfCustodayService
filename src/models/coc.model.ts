import mongoose, { HydratedDocument } from "mongoose";
import { LogActionEnum } from "../Utils/enum/coc.enum";

export interface IChainOfCustodyLog {
    evidenceId: string;
    action: LogActionEnum;
    actionBy: string;
    actionByRole?: string;
    description?: string;
    changedFields?: string[];
    oldValue?: Record<string, any>;
    newValue?: Record<string, any>;
    ipAddress?: string;
    userAgent?: string;
    requestId?: string;
    createdAt?: Date;
    updatedAt?: Date;
}

export const ChainOfCustodyLog = new mongoose.Schema<IChainOfCustodyLog>({
    evidenceId: { type: String, required: true },
    action: { type: String, required: true, enum: LogActionEnum },
    actionBy: { type: String, required: true },
    actionByRole: { type: String },
    description: { type: String },
    changedFields: { type: [String], },
    oldValue: { type: mongoose.Schema.Types.Mixed, required: false },
    newValue: { type: mongoose.Schema.Types.Mixed, required: false },
    ipAddress: { type: String, required: false },
    userAgent: { type: String, required: false },
    requestId: { type: String, required: false }
}, { timestamps: true, toJSON: { virtuals: true }, toObject: { virtuals: true } });

export type HydratedChainOfCustodyLog = HydratedDocument<IChainOfCustodyLog>;
export const ChainOfCustodyLogModel = mongoose.model<IChainOfCustodyLog, mongoose.Model<IChainOfCustodyLog>>("ChainOfCustodyLog", ChainOfCustodyLog);

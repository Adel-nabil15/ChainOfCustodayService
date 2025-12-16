


import { ChainOfCustodyLogModel, IChainOfCustodyLog } from "../models/coc.model";
import { BaseRepository } from "./service/repo.service";

export class ChainOfCustodyRepository extends BaseRepository<IChainOfCustodyLog> {
    constructor() {
        super(ChainOfCustodyLogModel);
    }
}
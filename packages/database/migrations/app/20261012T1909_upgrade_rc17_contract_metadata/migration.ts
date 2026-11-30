#!/usr/bin/env -S node
import { Migration, MigrationCLI } from "@prisma/orm-postgres/migration";
import type { Contract as End } from "../../snapshots/c2b9a1484b46b7ad55adcd6f3cdb52980d591738bfed4e5023e49f2b5659ab07/contract";
import endContract from "../../snapshots/c2b9a1484b46b7ad55adcd6f3cdb52980d591738bfed4e5023e49f2b5659ab07/contract.json" with {
  type: "json",
};
import type { Contract as Start } from "../../snapshots/ced010d0867fe23baa56a3fe63ba30a084e2b112d8d41ff94b5c665ce9c749c3/contract";
import startContract from "../../snapshots/ced010d0867fe23baa56a3fe63ba30a084e2b112d8d41ff94b5c665ce9c749c3/contract.json" with {
  type: "json",
};

/** Empty ops: rc.17 storage-hash change (FK backing-index metadata) with no DDL. */
export default class M extends Migration<Start, End> {
  override readonly startContractJson = startContract;
  override readonly endContractJson = endContract;

  override get operations() {
    return [];
  }
}

MigrationCLI.run(import.meta.url, M);

#!/usr/bin/env -S node
import { Migration, MigrationCLI } from "@prisma/orm-postgres/migration";
import type { Contract as Start } from "../../snapshots/1d98134f4658c998a72790e6a17b745d1af31ac0ea6357aa92d87f7429f09499/contract";
import startContract from "../../snapshots/1d98134f4658c998a72790e6a17b745d1af31ac0ea6357aa92d87f7429f09499/contract.json" with {
  type: "json",
};
import type { Contract as End } from "../../snapshots/ced010d0867fe23baa56a3fe63ba30a084e2b112d8d41ff94b5c665ce9c749c3/contract";
import endContract from "../../snapshots/ced010d0867fe23baa56a3fe63ba30a084e2b112d8d41ff94b5c665ce9c749c3/contract.json" with {
  type: "json",
};

export default class M extends Migration<Start, End> {
  override readonly startContractJson = startContract;
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      this.dropConstraint({
        constraint: "account_issuer_accountId_uidx",
        schema: "public",
        table: "account",
      }),
      this.dropColumn({ column: "issuer", schema: "public", table: "account" }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);

import { Nuchabäl } from "nuchabal";
import {
  runukRucheelRajilanïkChabäl,
  runukRucheelRajilanïkTzib,
  runukRucheelRubiChabäl,
  runukRucheelRubiTzib,
  runukRucheelRucholanemTzib,
  runukRucheelRunukChabäl,
  runukRucheelRunukGlChabäl,
  runukRucheelRunukI1Chabäl,
  runukRucheelRunukI2Chabäl,
  runukRucheelRunukI3Chabäl,
  runukRucheelRunukTzib,
  runukRucheelRutzibanemChabäl,
  runukRucheelRutzibTzib,
  tachojmisajKel,
} from "./jantape.ts";
import type { Oublier } from "@constl/interface";
import type {
  KelChumilChabäl,
  KelChumilTzibanem,
  RucholajEtamabälChabäl,
  RucholajEtamabälTzibanem,
} from "./jantape.ts";
import type { Constellation } from "@constl/ipa";
import type { அங்கீகரிக்கப்பட்ட_உறுப்படி_வகை, பிணையம்_பரிந்துரை } from "@lassi-js/kili";
import type {
  RubanikilKetamabälTaqChabäl,
  RubanikilKetamabälTaqTzibanem,
} from "nuchabal/dist/rubanikil.js";

export class Kel extends Nuchabäl {
  chumil: Constellation;
  kelChabäl: KelChumilChabäl;
  kelTzibanem: KelChumilTzibanem;
  tamestajKel: Oublier | Promise<Oublier>;

  constructor({ chumil }: { chumil: Constellation }) {
    super();
    this.chumil = chumil;

    const { kelChabäl, kelTzibanem } = tachojmisajKel({
      chumil: this.chumil!,
    });
    this.kelChabäl = kelChabäl;
    this.kelTzibanem = kelTzibanem;
    this.tamestajKel = this._tachojmisajKel().then(
      (tamestaj) => (this.tamestajKel = tamestaj),
    );
  }

  private async _tachojmisajKel(): Promise<Oublier> {
    const tamestajTaqChabäl = await this.kelChabäl.உறுப்படிகளை_கேள்ளு({
      செ: (retamabälChabäl) =>
        this.tajunumajKetamabälTaqChabäl(
          tajalPaRubanikilRetamabalChabäl(retamabälChabäl),
        ),
    });
    const tamestajTaqTzibanem = await this.kelTzibanem.உறுப்படிகளை_கேள்ளு({
      செ: (retamabälTzibanem) =>
        this.tajunumajKetamabälTaqTzibanem(
          tajalPaRubanikilRetamabalTzibanem(retamabälTzibanem),
        ),
    });
    const tamestajKel = async () => {
      await Promise.all([tamestajTaqChabäl(), tamestajTaqTzibanem()]);
    };
    return tamestajKel;
  }

  xujalRi() {
    this.événements.emit("xujalRi'");
  }

  async tachilabejTzibanem(tzib: RucholajEtamabälTzibanem) {
    return await this.kelTzibanem.பரிந்துரையு({ பரிந்துரை: tzib });
  }

  async takulTzibanem(chilaben: பிணையம்_பரிந்துரை<RucholajEtamabälTzibanem>) {
    return await this.kelTzibanem.அங்கீகரி({ பரிந்துரை: chilaben });
  }

  async tachilabejChabäl(tzib: RucholajEtamabälChabäl) {
    return await this.kelChabäl.பரிந்துரையு({ பரிந்துரை: tzib });
  }
  async takulChabäl(chilaben: பிணையம்_பரிந்துரை<RucholajEtamabälChabäl>) {
    return await this.kelChabäl.அங்கீகரி({ பரிந்துரை: chilaben });
  }

  async tatzapij(): Promise<void> {
    const tamestajKel =
      typeof this.tamestajKel === "function"
        ? this.tamestajKel
        : await this.tamestajKel;
    await tamestajKel();
  }
}

const tajalPaRubanikilRetamabalChabäl = (
  relesaxïkRuxeelTzijChabäl: அங்கீகரிக்கப்பட்ட_உறுப்படி_வகை<RucholajEtamabälChabäl>[],
): RubanikilKetamabälTaqChabäl => {
  const retamabäl: RubanikilKetamabälTaqChabäl = {};

  for (const r of relesaxïkRuxeelTzijChabäl) {
    retamabäl[r[runukRucheelRunukChabäl]] = {
      aj: r[runukRucheelRajilanïkChabäl],
      "rb'": r[runukRucheelRubiChabäl],
      tz: r[runukRucheelRutzibanemChabäl],
      rn: {
        gl: r[runukRucheelRunukGlChabäl],
        i1: r[runukRucheelRunukI1Chabäl],
        i2: r[runukRucheelRunukI2Chabäl],
        i3: r[runukRucheelRunukI3Chabäl],
      },
    };
  }

  return retamabäl;
};

const tajalPaRubanikilRetamabalTzibanem = (
  relesaxïkRuxeelTzijTzibanem: அங்கீகரிக்கப்பட்ட_உறுப்படி_வகை<RucholajEtamabälTzibanem>[],
): RubanikilKetamabälTaqTzibanem => {
  const retamabäl: RubanikilKetamabälTaqTzibanem = {};

  for (const r of relesaxïkRuxeelTzijTzibanem) {
    retamabäl[r[runukRucheelRunukTzib]] = {
      aj: r[runukRucheelRajilanïkTzib],
      "rb'": r[runukRucheelRubiTzib],
      ch: r[runukRucheelRucholanemTzib],
      tz: r[runukRucheelRutzibTzib],
    };
  }

  return retamabäl;
};

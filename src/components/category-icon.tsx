import {
  GiDrop,
  GiHeartOrgan,
  GiButterfly,
  GiSun,
  GiLiver,
  GiKidneys,
  GiThermometerScale,
  GiChemicalDrop,
  GiPlantSeed,
  GiPollenDust,
  GiRibbonMedal,
  GiVirus,
} from "react-icons/gi";

const MAP = {
  diabetes: GiDrop,
  heart: GiHeartOrgan,
  thyroid: GiButterfly,
  vitamins: GiSun,
  liver: GiLiver,
  kidney: GiKidneys,
  fever: GiThermometerScale,
  hormone: GiChemicalDrop,
  fertility: GiPlantSeed,
  allergy: GiPollenDust,
  cancer: GiRibbonMedal,
  covid: GiVirus,
} as const;

export type CategoryIconName = keyof typeof MAP;

export function CategoryIcon({
  name,
  className = "",
}: {
  name: string;
  className?: string;
}) {
  const Icon = MAP[name as CategoryIconName] || GiDrop;
  return <Icon className={className} aria-hidden />;
}

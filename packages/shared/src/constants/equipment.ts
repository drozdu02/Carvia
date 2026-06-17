export enum CarEquipment {
  BLUETOOTH = "Bluetooth",
  RADIO = "Radio",
  PREMIUM_SOUND = "Nagłośnienie premium",
  GPS = "Nawigacja GPS",
  USB = "USB",
  AUTO_AC = "Klimatyzacja automatyczna",
  HEATED_SEATS = "Podgrzewane fotele",
  LEATHER = "Skórzana tapicerka",
  ELECTRIC_WINDOWS = "Elektryczne szyby",
  ELECTRIC_MIRRORS = "Elektryczne lusterka",
  ARMREST = "Podłokietnik",
  TINTED_WINDOWS = "Przyciemniane szyby",
  ABS = "ABS",
  ESP = "ESP",
  FRONT_AIRBAGS = "Poduszki powietrzne przednie",
  SIDE_AIRBAGS = "Poduszki powietrzne boczne",
  PARKING_SENSORS = "Czujniki parkowania",
  REAR_CAMERA = "Kamera cofania",
  ALARM = "Alarm",
  CRUISE_CONTROL = "Tempomat",
  LANE_ASSIST = "Asystent pasa ruchu",
  POWER_STEERING = "Wspomaganie kierownicy",
  START_STOP = "Start-stop",
}

export const CAR_EQUIPMENT_VALUES = Object.values(CarEquipment);

export type EquipmentCategory = {
  name: string;
  items: CarEquipment[];
};

export const EQUIPMENT_CATEGORIES: EquipmentCategory[] = [
  {
    name: "Audio i multimedia",
    items: [
      CarEquipment.BLUETOOTH,
      CarEquipment.RADIO,
      CarEquipment.PREMIUM_SOUND,
      CarEquipment.GPS,
      CarEquipment.USB,
    ],
  },
  {
    name: "Komfort",
    items: [
      CarEquipment.AUTO_AC,
      CarEquipment.HEATED_SEATS,
      CarEquipment.LEATHER,
      CarEquipment.ELECTRIC_WINDOWS,
      CarEquipment.ELECTRIC_MIRRORS,
      CarEquipment.ARMREST,
      CarEquipment.TINTED_WINDOWS,
    ],
  },
  {
    name: "Bezpieczeństwo",
    items: [
      CarEquipment.ABS,
      CarEquipment.ESP,
      CarEquipment.FRONT_AIRBAGS,
      CarEquipment.SIDE_AIRBAGS,
      CarEquipment.PARKING_SENSORS,
      CarEquipment.REAR_CAMERA,
      CarEquipment.ALARM,
    ],
  },
  {
    name: "Systemy wspomagania",
    items: [
      CarEquipment.CRUISE_CONTROL,
      CarEquipment.LANE_ASSIST,
      CarEquipment.POWER_STEERING,
      CarEquipment.START_STOP,
    ],
  },
];

export const groupEquipmentByCategory = (
  selected: CarEquipment[],
): EquipmentCategory[] => {
  const selectedSet = new Set(selected);

  return EQUIPMENT_CATEGORIES.map((category) => ({
    name: category.name,
    items: category.items.filter((item) => selectedSet.has(item)),
  })).filter((category) => category.items.length > 0);
};

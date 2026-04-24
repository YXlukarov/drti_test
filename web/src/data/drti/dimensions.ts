import type { DimensionDefinition } from "@/types/drti";

export const dimensions: DimensionDefinition[] = [
  {
    pair: "FT",
    left: "F",
    right: "T",
    leftLabel: "Flame",
    rightLabel: "Tide",
    leftDescription: "先点燃局势、主动出击、抢控制权",
    rightDescription: "先感知局势、顺势而为、等待最佳时机",
  },
  {
    pair: "CV",
    left: "C",
    right: "V",
    leftLabel: "Crown",
    rightLabel: "Veil",
    leftDescription: "台前主导、愿意成为旗帜与中心",
    rightDescription: "幕后行动、倾向独立判断与隐藏锋芒",
  },
  {
    pair: "OW",
    left: "O",
    right: "W",
    leftLabel: "Oath",
    rightLabel: "Wish",
    leftDescription: "优先责任、承诺、规则与底线",
    rightDescription: "优先情感、牵挂、欲望与内心选择",
  },
  {
    pair: "BD",
    left: "B",
    right: "D",
    leftLabel: "Blade",
    rightLabel: "Dream",
    leftDescription: "结果导向、执行清晰、动作落地",
    rightDescription: "直觉导向、想象丰富、重视精神世界与可能性",
  },
];

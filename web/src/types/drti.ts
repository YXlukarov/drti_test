export type DimensionLetter = "F" | "T" | "C" | "V" | "O" | "W" | "B" | "D";
export type TypeCode =
  | "FCOB"
  | "FCOD"
  | "FCWB"
  | "FCWD"
  | "FVOB"
  | "FVOD"
  | "FVWB"
  | "FVWD"
  | "TCOB"
  | "TCOD"
  | "TCWB"
  | "TCWD"
  | "TVOB"
  | "TVOD"
  | "TVWB"
  | "TVWD";

export interface DimensionDefinition {
  pair: "FT" | "CV" | "OW" | "BD";
  left: DimensionLetter;
  right: DimensionLetter;
  leftLabel: string;
  rightLabel: string;
  leftDescription: string;
  rightDescription: string;
}

export interface QuestionOption {
  id: "A" | "B" | "C" | "D";
  text: string;
  scores: [DimensionLetter, DimensionLetter];
}

export interface QuestionDefinition {
  id: number;
  module: "A" | "B" | "C" | "D";
  prompt: string;
  options: QuestionOption[];
}

export interface ResultTypeDefinition {
  code: TypeCode;
  name: string;
  tagline: string;
  summary: string[];
  fullDescription: string;
  representativeCharacter: string;
  representativeQuote: string;
  kotodama: string;
  academyTendency: string;
  socialStyle: string;
  romanceStyle: string;
  similarTypes: TypeCode[];
  oppositeTypes: TypeCode[];
}

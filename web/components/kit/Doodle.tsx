import React from "react";

export type DoodleName =
  | "arr_d_ink"
  | "arr_d_red"
  | "arr_loop"
  | "arr_note_l"
  | "arr_note_r"
  | "arr_note_u"
  | "arr_note_ul"
  | "arr_note_w"
  | "arr_r_dash"
  | "arr_r_ink"
  | "arr_r_ink2"
  | "arr_r_red"
  | "arr_r_white"
  | "chk_green"
  | "chk_green2"
  | "chk_ink"
  | "chk_white"
  | "circ_ink_w"
  | "circ_red_a"
  | "circ_red_b"
  | "circ_red_c"
  | "dash_ink"
  | "ln_ink_1200"
  | "ln_ink_300"
  | "ln_ink_420"
  | "ln_ink_760"
  | "ln_ink_dash_420"
  | "ln_white_420"
  | "orbit"
  | "sq_blue_300"
  | "sq_red_300"
  | "sq_red_520"
  | "sq_white_300"
  | "star_blue"
  | "star_red"
  | "star_white"
  | "star_yel"
  | "tape_b"
  | "tape_p"
  | "tape_y";

export const ALL_DOODLE_NAMES: readonly DoodleName[] = [
  "arr_r_ink",
  "arr_r_ink2",
  "arr_r_red",
  "arr_r_white",
  "arr_r_dash",
  "arr_d_ink",
  "arr_d_red",
  "arr_loop",
  "arr_note_l",
  "arr_note_r",
  "arr_note_u",
  "arr_note_ul",
  "arr_note_w",
  "circ_red_a",
  "circ_red_b",
  "circ_red_c",
  "circ_ink_w",
  "sq_red_300",
  "sq_red_520",
  "sq_blue_300",
  "sq_white_300",
  "ln_ink_300",
  "ln_ink_420",
  "ln_ink_760",
  "ln_ink_1200",
  "ln_ink_dash_420",
  "ln_white_420",
  "chk_green",
  "chk_green2",
  "chk_ink",
  "chk_white",
  "dash_ink",
  "star_red",
  "star_yel",
  "star_blue",
  "star_white",
  "tape_y",
  "tape_p",
  "tape_b",
  "orbit",
];

export interface DoodleProps {
  name: DoodleName;
  alt?: string;
  className?: string;
  width?: number;
  height?: number;
  flipY?: boolean;
  flipX?: boolean;
  style?: React.CSSProperties;
}

export function Doodle({
  name,
  alt = "",
  className = "",
  width,
  height,
  flipY = false,
  flipX = false,
  style,
}: DoodleProps) {
  const transforms: string[] = [];
  if (flipX) transforms.push("scaleX(-1)");
  if (flipY) transforms.push("scaleY(-1)");

  const mergedStyle: React.CSSProperties = {
    ...(transforms.length > 0 ? { transform: transforms.join(" ") } : {}),
    ...style,
  };

  return (
    /* eslint-disable-next-line @next/next/no-img-element */
    <img
      src={`/doodles/${name}.svg`}
      alt={alt}
      aria-hidden={alt === "" ? true : undefined}
      width={width}
      height={height}
      draggable={false}
      style={mergedStyle}
      className={`select-none pointer-events-none ${className}`}
    />
  );
}

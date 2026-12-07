NexusPlan doodle kit (same hand-drawn pieces used in the redesigned deck)
Put this folder at web/public/doodles/ and wrap them in a <Doodle name="..."/> component.
Viewbox scale: 100 units = 1 inch in the deck; scale freely with width/height in CSS.

arr_r_ink / arr_r_ink2 / arr_r_red / arr_r_white / arr_r_dash   arrow pointing right (dash = dashed "weak link")
arr_d_ink / arr_d_red                                            arrow pointing down (flip with scaleY(-1) for up)
arr_loop                                                         wide U-shaped loop-back arrow (Verify -> Observe)
arr_note_l / _r / _u / _ul / _w                                  curved pointer arrows for handwritten notes
circ_red_a / circ_red_b / circ_red_c / circ_ink_w                hand-drawn emphasis circles (wide / medium / round / white-on-dark)
sq_red_300 / sq_red_520 / sq_blue_300 / sq_white_300             squiggle underlines
ln_ink_300 / 420 / 760 / 1200 / ln_ink_dash_420 / ln_white_420   hand-ruled lines (use as dividers / table rules)
chk_green / chk_green2 / chk_ink / chk_white                     marker check marks (animate with stroke-dashoffset)
dash_ink                                                         marker dash for "none"
star_red / star_yel / star_blue / star_white                     doodle sparkles / bullets
tape_y / tape_p / tape_b                                         masking tape (yellow / pink / blue) with torn ends; rotate -8..8deg
orbit                                                            concentric orbit sketch with 4 planets (closing section / LoopDial base)

Palette: ink #16213E, paper #FFFDF7, tomato #FF4B3E, sun #FFC933, mint #2EC4B6, violet #6C4DFF, pink #FF8FB1, sky #4CC9F0
Colours are baked into the SVGs; if you need to recolour, inline the SVG and swap stroke values for CSS variables.

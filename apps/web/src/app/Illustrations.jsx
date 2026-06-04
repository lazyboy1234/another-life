// Vector illustrations ported from mobile (react-native-svg → HTML SVG)

const GOLD = "#B8A070";
const GOLD_DEEP = "#8A7040";
const INK_SOFT = "#4A4540";
const INK_MUTED = "#8A8070";
const MAROON = "#5C2028";
const CREAM = "#F5F0E8";

export function OrnamentDivider({ width = 200 }) {
  return (
    <svg width={width} height={20} viewBox="0 0 200 20" fill="none" style={{ display: "block", margin: "0 auto" }}>
      <path d="M10 10 L80 10" stroke={GOLD_DEEP} strokeWidth={0.8} strokeLinecap="round" />
      <path d="M120 10 L190 10" stroke={GOLD_DEEP} strokeWidth={0.8} strokeLinecap="round" />
      <g fill={GOLD_DEEP}>
        <circle cx="100" cy="10" r="2.5" />
        <path d="M100 4 Q95 7 90 10 Q95 13 100 16 Q105 13 110 10 Q105 7 100 4Z" opacity="0.65" />
      </g>
      <circle cx="82" cy="10" r="1.4" fill={GOLD_DEEP} />
      <circle cx="118" cy="10" r="1.4" fill={GOLD_DEEP} />
    </svg>
  );
}

export function CornerOrnaments() {
  return (
    <>
      <svg style={{ position: "absolute", top: 16, left: 16 }} width="32" height="32" viewBox="0 0 32 32" fill="none">
        <path d="M2 2 L24 2 M2 2 L2 24" stroke={GOLD_DEEP} strokeWidth="1" />
        <path d="M2 8 L16 8 M8 2 L8 16" stroke={GOLD_DEEP} strokeWidth="0.6" opacity="0.6" />
        <circle cx="8" cy="8" r="2" fill={GOLD_DEEP} opacity="0.8" />
        <path d="M4 4 L6 2 L8 4 L6 6 Z" fill={GOLD_DEEP} opacity="0.4" />
      </svg>
      <svg style={{ position: "absolute", top: 16, right: 16, transform: "scaleX(-1)" }} width="32" height="32" viewBox="0 0 32 32" fill="none">
        <path d="M2 2 L24 2 M2 2 L2 24" stroke={GOLD_DEEP} strokeWidth="1" />
        <path d="M2 8 L16 8 M8 2 L8 16" stroke={GOLD_DEEP} strokeWidth="0.6" opacity="0.6" />
        <circle cx="8" cy="8" r="2" fill={GOLD_DEEP} opacity="0.8" />
        <path d="M4 4 L6 2 L8 4 L6 6 Z" fill={GOLD_DEEP} opacity="0.4" />
      </svg>
      <svg style={{ position: "absolute", bottom: 16, left: 16, transform: "scaleY(-1)" }} width="32" height="32" viewBox="0 0 32 32" fill="none">
        <path d="M2 2 L24 2 M2 2 L2 24" stroke={GOLD_DEEP} strokeWidth="1" />
        <path d="M2 8 L16 8 M8 2 L8 16" stroke={GOLD_DEEP} strokeWidth="0.6" opacity="0.6" />
        <circle cx="8" cy="8" r="2" fill={GOLD_DEEP} opacity="0.8" />
      </svg>
      <svg style={{ position: "absolute", bottom: 16, right: 16, transform: "scale(-1,-1)" }} width="32" height="32" viewBox="0 0 32 32" fill="none">
        <path d="M2 2 L24 2 M2 2 L2 24" stroke={GOLD_DEEP} strokeWidth="1" />
        <path d="M2 8 L16 8 M8 2 L8 16" stroke={GOLD_DEEP} strokeWidth="0.6" opacity="0.6" />
        <circle cx="8" cy="8" r="2" fill={GOLD_DEEP} opacity="0.8" />
      </svg>
    </>
  );
}

export function hash(s) {
  let h = 2166136261;
  for (let i = 0; i < String(s).length; i++) {
    h = (h ^ String(s).charCodeAt(i)) * 16777619 >>> 0;
  }
  return h;
}
export function rnd(seed, salt = 0) {
  const x = Math.sin((seed + salt) * 9999) * 10000;
  return x - Math.floor(x);
}

// Avatar path data from fangpenlin/avataaars (MIT License)
// https://github.com/fangpenlin/avataaars — coordinate system 264×280
// Shirts: local frame y:0–110 inside translate(0,170); rendered with scale(0.7576) > translate(0,170)
// Hair: full 264×280 canvas; rendered with translate(0,14) scale(0.7576)
const SHIRT_PATHS = {
  vneck: "M171.319631,29.9364358 C205.706337,35.3665707 232,65.13854 232,101.051724 L232,110 L32,110 L32,101.051724 C32,65.1380521 58.2943778,35.3657617 92.6817711,29.9362145 C93.5835973,35.0053598 96.116393,39.8238432 100.236125,43.5389794 L129.321203,69.7676333 C130.843316,71.1402598 133.156684,71.1402598 134.678797,69.7676333 L163.763875,43.5389794 C168.414164,38.7873666 170.517305,34.4520434 171.319628,29.9364354 Z",
  blazerL: "M68.784807,1.12 C30.512317,2.80 0,34.36 0,73.05 L0,82 L69.36,82 C65.96,69.92 64,55.71 64,40.5 C64,26.17 65.74,12.73 68.784807,1.12 Z",
  blazerR: "M131.638323,82 L200,82 L200,73.05 C200,34.71 170.02,3.36 132.23,1.17 C135.27,12.77 137,26.19 137,40.5 C137,55.71 135.04,69.92 131.638323,82 Z",
  blazerWL: "M69,0 C65,19.33 66.67,46.67 74,82 L58,82 L44,46 L50,37 L44,31 L63,1 C65.03,0.37 67.03,0.04 69,0 Z",
  blazerWR: "M151,0 C147,19.33 148.67,46.67 156,82 L140,82 L126,46 L132,37 L126,31 L145,1 C147.03,0.37 149.03,0.04 151,0 Z",
  crewNeck: "M165.960472,29.2949161 C202.936473,32.3249982 232,63.2942856 232,101.051724 L232,110 L32,110 L32,101.051724 C32,62.9525631 61.591985,31.7649812 99.0454063,29.2195264 C99.0152598,29.5931145 99,29.9692272 99,30.3476251 C99,42.2107177 113.998461,51.8276544 132.5,51.8276544 C151.001539,51.8276544 166,42.2107177 166,30.3476251 C166,29.9946691 165.986723,29.6437014 165.960472,29.2949161 Z",
  scoopNeck: "M181.544255,32.3304167 C210.784209,41.4878872 232,68.7921987 232,101.051724 L232,110 L32,110 L32,101.051724 C32,68.3969699 53.7388273,40.8195914 83.5340368,32.0020332 C83.182234,33.4201865 83,34.8712315 83,36.3476251 C83,52.6289957 105.161905,65.8276544 132.5,65.8276544 C159.838095,65.8276544 182,52.6289957 182,36.3476251 C182,34.9849859 181.844766,33.6439396 181.544255,32.3304167 Z",
  hoodie: "M108,13.0708856 C90.0813006,15.075938 76.2798424,20.5518341 76.004203,34.6449676 C50.1464329,45.5680933 32,71.1646257 32,100.999485 L32,110 L232,110 L232,100.999485 C232,71.1646257 213.853567,45.5680933 187.995797,34.6449832 C187.720158,20.5518341 173.918699,15.075938 156,13.0708856 L156,32 C156,45.254834 145.254834,56 132,56 C118.745166,56 108,45.254834 108,32 Z",
  collarSweater: "M105.192402,29.0517235 L104,29.0517235 C64.235498,29.0517235 32,61.2872215 32,101.051724 L32,110 L232,110 L232,101.051724 C232,61.2872215 199.764502,29.0517235 160,29.0517235 L158.807598,29.0517235 C158.934638,30.0353144 159,31.0364513 159,32.0517235 C159,45.8588423 146.911688,57.0517235 132,57.0517235 C117.088312,57.0517235 105,45.8588423 105,32.0517235 C105,31.0364513 105.065362,30.0353144 105.192402,29.0517235 Z",
  overall: "M94,29.6883435 L94,74 L170,74 L170,29.6883435 C179.362956,30.9893126 188.149952,34.0907916 196.00002,38.6318143 L196,110 L68,110 L68,38.6318027 C75.8500482,34.0907916 84.6370437,30.9893126 94,29.6883435 Z",
  graphicShirt: "M165.624032,29.2681342 C202.760022,32.1373245 232,63.1798426 232,101.051724 L232,110 L32,110 L32,101.051724 C32,62.8348009 61.7752018,31.5722494 99.3929298,29.1967444 C99.1342224,30.2735458 99,31.3767131 99,32.5 C99,44.3741221 113.998461,54 132.5,54 C151.001539,54 166,44.3741221 166,32.5 C166,31.4015235 165.871641,30.3222877 165.624025,29.2681336 Z",
};

const HAIR_PATHS = {
  shortFlat: "M180.14998,39.9204083 C177.390206,37.1003988 174.185913,34.7068297 171.069252,32.3065503 C170.381566,31.777442 169.682843,31.2610833 169.010544,30.7118441 C168.857687,30.5870323 167.291999,29.4657388 167.104691,29.0530544 C166.653816,28.0602634 166.915042,28.8332916 166.977255,27.6485857 C167.055857,26.150508 170.11064,21.9193194 167.831176,20.9490079 C166.828413,20.522232 165.039628,21.6579526 164.077671,22.0330592 C162.196235,22.7671676 160.291721,23.3932399 158.346734,23.9330847 C159.278588,22.0763407 161.055333,18.3594977 157.71591,19.3543018 C155.114345,20.1293431 152.690052,22.1219709 150.075777,23.0594018 C150.940735,21.6415124 154.399901,17.2479341 151.274209,17.0023366 C150.301549,16.925839 147.471201,18.7503735 146.423952,19.1395717 C143.287223,20.3054888 140.083264,21.0590571 136.789999,21.6525844 C125.59203,23.6707114 112.497238,23.0953019 102.1368,28.1934632 C94.1494796,32.1236942 86.262502,38.2220278 81.648386,45.987539 C77.2011742,53.472559 75.537818,61.6641751 74.6069673,70.2412987 C73.9239644,76.535909 73.8684412,83.0425652 74.1878671,89.3599905 C74.2922241,91.4297869 74.5250203,100.970847 77.5319724,98.0813859 C79.0300967,96.641688 79.019059,90.8282073 79.3963495,88.8604076 C80.1472513,84.9452748 80.870057,81.0126951 82.122006,77.2227096 C84.3282191,70.5439339 86.9307879,63.4296587 92.4269209,58.8297383 C95.9539853,55.8782066 98.4307906,51.8889248 101.806002,48.9112229 C103.322188,47.5738572 102.165231,47.7130963 104.602902,47.888571 C106.240504,48.006337 107.885464,48.0512961 109.52641,48.0942421 C113.322394,48.1928837 117.124399,48.16772 120.921387,48.1811407 C128.56821,48.208653 136.179243,48.316689 143.818708,47.9164188 C147.213653,47.7385955 150.617965,47.6423024 154.00388,47.3282597 C155.895349,47.152785 159.251496,45.9405668 160.808488,46.8669256 C162.233362,47.7144383 163.71309,50.4817719 164.736257,51.615144 C167.153525,54.2935659 170.035717,56.3392052 172.862385,58.5354911 C178.756547,63.114945 181.732392,68.8666908 183.522515,76.023241 C185.305949,83.1532854 184.805905,89.76815 187.013456,96.78479 C187.401784,98.0184813 188.428965,100.14498 189.695296,98.2389151 C189.930434,97.8849461 189.869559,95.9390277 189.869559,94.819339 C189.869559,90.2995934 191.014141,86.9083772 190.999758,82.3591197 C190.943566,68.5271489 190.49637,50.4908308 180.14998,39.9204083 Z",
  caesar: "M1,64 C1.34685629,65.488448 2.67275588,65.2226722 3,64 C2.53726005,62.445722 6.29594493,35.2480719 16,28 C19.618222,25.4833872 39.0082164,23.2319099 58.3126144,23.245568 C77.4086061,23.2590787 96.4208396,25.5105561 100,28 C109.704055,35.2480719 113.46274,62.445722 113,64 C113.327244,65.2226722 114.653144,65.488448 115,64 C115.719178,53.7019177 115,0.274362825 58,1 C1,1.72563718 0.280821545,53.7019177 1,64 Z",
  frizzle: "M90.9102919,55.3613196 L175.085702,55.3613196 C193.333279,44.8338001 196.759397,26.1510357 183.849606,9.92600089 C180.635746,5.88682054 175.085702,21.6755614 158.028596,22.6504878 C140.97149,23.6254143 142.608865,16.3498661 124.45759,19.0739248 C106.306316,21.7979835 108.311575,36.37843 96.4671989,39.8768239 C88.5709482,42.2090865 86.7186458,47.370585 90.9102919,55.3613196 Z",
  shortWaved: "M183.679824,38.9488198 C189.086072,33.9985622 190.387393,23.9615454 187.317704,17.4493246 C183.549263,9.45385312 175.901319,8.45217737 168.572342,11.9686703 C161.664469,15.2835661 155.515175,16.3878671 147.950196,14.7817319 C140.691624,13.2406923 133.805566,10.5226172 126.303388,10.0762471 C113.978028,9.34292483 102.003367,13.914565 93.6031232,23.1292512 C92.0003538,24.8871655 90.7089493,26.8971594 89.4882796,28.9343872 C88.5115454,30.5644351 87.4105298,32.3133822 86.9950459,34.1921885 C86.7973853,35.0855929 87.165272,37.2898774 86.7203704,38.0218712 C86.2391099,38.8123183 84.4244668,39.5373375 83.6510124,40.1238625 C82.0842713,41.3125222 80.7267597,42.6539573 79.4713836,44.1710842 C76.8052796,47.3926541 75.3376994,50.7577001 74.1034777,54.7428152 C70.0005333,67.9877849 69.6528094,83.7412616 74.9569218,96.7467724 C75.6639385,98.4811062 77.8550622,102.098564 79.1431613,98.3847912 C79.3976741,97.6508047 78.8086588,95.1907873 78.8099809,94.4501584 C78.8146084,91.7300906 80.3160587,73.7213568 86.857084,63.6330196 C88.9862338,60.3491948 98.8298903,48.0522456 100.840541,47.9536058 C101.9058,49.6464245 112.720532,60.4624529 140.783385,59.1948919 C153.445253,58.6229725 163.18265,52.9341181 165.520833,50.4680909 C166.549375,56.0008881 178.51323,64.2839965 180.33625,67.6921976 C185.602529,77.5376948 186.770677,97.9957204 188.780988,97.9573368 C190.791299,97.9189532 192.234429,92.7197798 192.647929,91.7270713 C195.719601,84.351669 196.242509,75.0948338 195.914948,67.1684434 C195.487565,56.9663626 191.276535,45.9419513 183.679824,38.9488198 Z",
  bob: "M38,79.3595521 L38,111 C38,133.339168 51.0804213,152.623239 70,161.610951 L70,174.74565 C50.3625813,177.434228 34.6409914,182.163507 23.3845374,181.000327 C9.16164761,179.530612 1.49623627,150.795665 1,126 C0.382878875,95.1640258 29.3189583,30.7950013 40,18 C47.9231015,8.50878211 69.6952966,0.550643437 94.0001685,1 C118.30504,1.44935656 140.861928,6.81215989 149.000169,17 C161.324059,32.4276364 186.868727,91.0786423 187.000169,126 C187.093514,150.800049 177.46255,175.65995 164.000169,177 C152.920532,178.102871 137.475571,175.511343 118,173.997342 L118,161.610951 C136.919579,152.623239 150,133.339168 150,111 L150,82.9882378 C140.478735,78.1305678 131.863294,72.248172 124.153679,65.3410505 C127.362309,70.6368571 130.848786,75.1475352 134.61311,78.8730846 C107.596314,71.2928169 86.1055278,58.4501118 70.1407506,40.3449693 C62.1597317,56.8095313 51.4461487,69.8143919 38.0000014,79.3595511 Z",
  bun: "M114.939716,28.3372418 C113.953527,28.5587334 112.985531,28.7906134 112.036894,29.0299707 C96.9448338,32.8379559 88.0168242,43.6513048 80.3566792,59.6480618 C76.5956048,67.5028569 74.3660182,76.7914798 74.0230569,85.4813651 C73.8884429,88.8932666 74.3484305,92.415154 75.267729,95.7003546 C75.6049405,96.9061873 77.4232441,101.086987 77.9224658,97.70885 C78.0885348,96.584253 77.4804043,95.0327505 77.4215529,93.8376154 C77.3444374,92.2693977 77.4273028,90.6807875 77.5341822,89.1149098 C77.7340739,86.1874141 78.2559568,83.3154127 79.1847257,80.524647 C80.5119249,76.5367405 82.2013644,72.212859 84.7874413,68.8480942 C91.1883705,60.5205939 95.7648164,43.2055199 133,41.6707324 C170.235184,40.1359449 181.748751,67.461069 185.182761,73.3006826 C189.2479,80.2147477 187.37751,88.7073939 188.619138,96.2008069 C189.091302,99.05041 190.164155,98.986558 190.751315,96.4378281 C191.748406,92.1082634 192.219217,87.6102098 191.901961,83.1592929 C191.183568,73.1114668 187.496636,46.7057251 167.308863,35.006118 C161.866498,31.8520537 156.438352,29.6874962 151.116597,28.2827668 C154.176091,25.3110645 156,21.5675963 156,17.5 C156,7.83501688 145.702549,0 133,0 C120.297451,0 110,7.83501688 110,17.5 C110,21.5924906 111.846303,25.3568736 114.939716,28.3372418 Z",
  longStraight: "M133.506381,81.3351151 C137.363649,83.3307002 140,87.3574737 140,92 L140,105 C140,111.018625 135.569129,116.002364 129.791419,116.867187 C128.048193,137.114792 115.530782,154.282984 98,162.610951 L98,181 L102,181 C119.490913,181 135.525121,187.236892 148,197.608051 L148,74 C148,53.5654643 139.717268,35.0654643 126.325902,21.6740982 C112.934536,8.28273213 94.4345357,0 74,0 C33.1309285,0 0,33.1309285 0,74 L0,257.716445 C13.5691766,255.775526 24,244.105888 24,230 L24,184.423101 C30.9346808,182.200199 38.3271796,181 46,181 L50,181 L50,162.610951 C38.7726252,157.277407 29.6015372,148.317951 24,137.245847 L24,75.2659587 C33.1467898,72.2910056 42.777598,68.0170651 52.3415164,62.4953343 C67.7445474,53.6023901 80.4313947,42.9409152 89.0661426,32.3970356 C90.8310687,37.5951441 93.1752556,42.8009742 96.1104311,47.8848473 C104.877881,63.0705152 117.224186,74.2337047 130,79.9170491 L130,80.1659169 Z",
};

export function Portrait({ seed = "luna", age = 8, size = 168, skinTone = null, overrideHair = null, overrideShirt = null }) {
  const h = hash(String(seed));
  const skinTones = ["#F0CFA9", "#E0B080", "#9C6840", "#F4D8B5", "#C68A5C"];
  const hairColors = ["#2A1810", "#4A2818", "#663D1C", "#5B4124", "#56422A", "#5C1E12", "#1A1A1A", "#574229"];
  const bgColors = ["#3A2E22", "#1F2E2A", "#2E1F2E", "#2A2218", "#1F2A36", "#1E1E2A"];
  const shirtColors = ["#1E2D4A", "#3A1520", "#162A1E", "#252530", "#2E2544", "#3A2A0A", "#4A3010", "#1A2A3A"];
  const onesieColors = ["#2A4A7A", "#6A2A3A", "#2A5A4A", "#3A3A6A", "#5A3A2A", "#2A5A2A"];

  const skin = skinTone || skinTones[Math.floor(rnd(h, 1) * skinTones.length)];
  const bg = bgColors[Math.floor(rnd(h, 3) * bgColors.length)];
  const eyeColor = ["#4A3520", "#2E4A6E", "#3E5E3A", "#5C2A1A"][Math.floor(rnd(h, 7) * 4)];
  const onesieColor = onesieColors[Math.floor(rnd(h, 11) * onesieColors.length)];
  const hairStyle = overrideHair !== null ? overrideHair : Math.floor(rnd(h, 9) * 15);
  const shirtStyle = overrideShirt !== null ? overrideShirt : Math.floor(rnd(h, 10) * 14);
  const hairColor = overrideHair !== null ? hairColors[overrideHair % hairColors.length] : hairColors[Math.floor(rnd(h, 2) * hairColors.length)];
  const shirtColor = overrideShirt !== null ? shirtColors[overrideShirt % shirtColors.length] : shirtColors[Math.floor(rnd(h, 8) * shirtColors.length)];

  const baby = age <= 2;
  const elder = age > 50;
  const HY = baby ? 78 : 82, HR = baby ? 46 : 48;
  const greyHair = elder && rnd(h, 15) > 0.35;
  const HC = greyHair ? "#4A4540" : hairColor;

  return (
    <svg width={size} height={size * 1.2} viewBox="0 0 200 240" style={{ display: "block", margin: "0 auto", borderRadius: 8, border: `2.5px solid ${GOLD_DEEP}`, boxShadow: "0 8px 28px rgba(30,10,5,0.5)" }}>
      <defs>
        <radialGradient id={`bgGrad-${h}`} cx="50%" cy="28%" r="72%">
          <stop offset="0%" stopColor={bg} stopOpacity="0.92" />
          <stop offset="100%" stopColor="#030101" />
        </radialGradient>
        <linearGradient id={`shirtG-${h}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={shirtColor} />
          <stop offset="100%" stopColor={shirtColor} stopOpacity="0.6" />
        </linearGradient>
      </defs>

      {/* Background */}
      <rect width="200" height="240" fill={`url(#bgGrad-${h})`} />

      {/* ── Baby body / onesie ── */}
      {baby && (
        <>
          <path d={`M52 240 L62 148 Q100 160 138 148 L148 240 Z`} fill={onesieColor} />
          <ellipse cx="100" cy="150" rx="38" ry="10" fill={onesieColor} />
          <circle cx="100" cy="183" r="4.5" fill="white" opacity="0.55" />
          <circle cx="100" cy="206" r="4.5" fill="white" opacity="0.55" />
          <circle cx="100" cy="229" r="4.5" fill="white" opacity="0.55" />
        </>
      )}

      {/* ── Clothing ── */}
      {!baby && (
        <>
          {/* Shoulder/arm skin base — narrowed for shirts with tight shoulder slopes (9,10,11,13) to avoid skin gap in armpit crease; wide for sleeveless (8,12) arms */}
          {(shirtStyle === 9 || shirtStyle === 10 || shirtStyle === 11) && (
            <path d="M20 240 L42 160 Q56 148 100 147 Q144 148 158 160 L180 240 Z" fill={skin} opacity="0.88" />
          )}
          {shirtStyle === 13 && (
            <path d="M20 240 L44 160 Q58 147 100 146 Q142 147 156 160 L180 240 Z" fill={skin} opacity="0.88" />
          )}
          {(shirtStyle !== 9 && shirtStyle !== 10 && shirtStyle !== 11 && shirtStyle !== 13) && (
            <path d="M20 240 L28 154 Q56 143 100 142 Q144 143 172 154 L180 240 Z" fill={skin} opacity="0.88" />
          )}
          {shirtStyle === 0 && (
            <g transform="scale(0.7576)"><g transform="translate(0,170)">
              <path d={SHIRT_PATHS.vneck} fill={`url(#shirtG-${h})`} />
            </g></g>
          )}
          {shirtStyle === 1 && (
            <g transform="scale(0.7576)"><g transform="translate(0,170)"><g transform="translate(32,28)">
              <path d={SHIRT_PATHS.blazerL} fill={`url(#shirtG-${h})`} />
              <path d={SHIRT_PATHS.blazerR} fill={`url(#shirtG-${h})`} />
              <path d={SHIRT_PATHS.blazerWL} fill={shirtColor} opacity="0.9" />
              <path d={SHIRT_PATHS.blazerWR} fill={shirtColor} opacity="0.9" transform="translate(141,41) scale(-1,1) translate(-141,-41)" />
              <path d="M149,58 L158.56,50.83 C160,49.75 162,49.77 163.41,50.88 L170,56 L149,58 Z" fill="#E8DCC8" opacity="0.8" />
            </g></g></g>
          )}
          {shirtStyle === 2 && (
            <g transform="scale(0.7576)"><g transform="translate(0,170)">
              <path d={SHIRT_PATHS.crewNeck} fill={`url(#shirtG-${h})`} />
            </g></g>
          )}
          {shirtStyle === 3 && (
            <g transform="scale(0.7576)"><g transform="translate(0,170)">
              <path d={SHIRT_PATHS.scoopNeck} fill={`url(#shirtG-${h})`} />
            </g></g>
          )}
          {shirtStyle === 4 && (
            <g transform="scale(0.7576)"><g transform="translate(0,170)">
              <path d={SHIRT_PATHS.hoodie} fill={`url(#shirtG-${h})`} />
              <line x1="132" y1="56" x2="118" y2="110" stroke="white" strokeWidth="2" opacity="0.12" />
              <line x1="132" y1="56" x2="146" y2="110" stroke="white" strokeWidth="2" opacity="0.12" />
            </g></g>
          )}
          {shirtStyle === 5 && (
            <g transform="scale(0.7576)"><g transform="translate(0,170)">
              <path d={SHIRT_PATHS.collarSweater} fill={`url(#shirtG-${h})`} />
              <path d="M115,29 Q132,22 149,29" fill="none" stroke={shirtColor} strokeWidth="6" strokeLinecap="round" opacity="0.6" />
            </g></g>
          )}
          {shirtStyle === 6 && (
            <g transform="scale(0.7576)"><g transform="translate(0,170)">
              <path d={SHIRT_PATHS.overall} fill={`url(#shirtG-${h})`} />
              <circle cx="81" cy="83" r="5" fill="white" opacity="0.5" />
              <circle cx="183" cy="83" r="5" fill="white" opacity="0.5" />
            </g></g>
          )}
          {shirtStyle === 7 && (
            <g transform="scale(0.7576)"><g transform="translate(0,170)">
              <path d={SHIRT_PATHS.graphicShirt} fill={`url(#shirtG-${h})`} />
              <polygon points="132,62 138,75 152,75 141,84 145,97 132,89 119,97 123,84 112,75 126,75" fill="white" opacity="0.25" />
            </g></g>
          )}
          {/* Tank top — wide straps, sleeveless; tapered arm shape avoids flat-slab appearance */}
          {shirtStyle === 8 && <>
            <path d="M52 240 L60 158 L74 146 L126 146 L140 158 L148 240 Z" fill={`url(#shirtG-${h})`} />
            <path d="M74 146 L70 130 L84 136 L84 146 Z" fill={`url(#shirtG-${h})`} />
            <path d="M126 146 L130 130 L116 136 L116 146 Z" fill={`url(#shirtG-${h})`} />
            {/* Arm shaping — taper the exposed skin columns with a skin-matching overlay so arms look rounded */}
            <path d="M20 240 L28 154 L38 148 L38 240 Z" fill={skin} opacity="0.88" />
            <path d="M180 240 L172 154 L162 148 L162 240 Z" fill={skin} opacity="0.88" />
          </>}
          {/* Turtleneck — wide body + tall folded collar */}
          {shirtStyle === 9 && <>
            <path d="M18 240 L30 160 Q56 148 82 146 L118 146 Q144 148 170 160 L182 240 Z" fill={`url(#shirtG-${h})`} />
            <path d="M82 146 L80 124 Q100 118 120 124 L118 146 Z" fill={shirtColor} />
            <path d="M83 138 L81 126 Q100 121 119 126 L117 138 Z" fill={shirtColor} opacity="0.6" />
          </>}
          {/* Suit — dress shirt base + blazer lapels + tie */}
          {shirtStyle === 10 && <>
            <path d="M18 240 L30 160 Q56 148 82 146 L118 146 Q144 148 170 160 L182 240 Z" fill="#E8E4DC" />
            <path d="M82 146 L54 172 L46 240 L18 240 L30 160 Q56 148 82 146 Z" fill={`url(#shirtG-${h})`} />
            <path d="M118 146 L146 172 L154 240 L182 240 L170 160 Q144 148 118 146 Z" fill={`url(#shirtG-${h})`} />
            <path d="M82 146 L70 160 L84 170 L92 157 Z" fill="#F0ECE4" opacity="0.9" />
            <path d="M118 146 L130 160 L116 170 L108 157 Z" fill="#F0ECE4" opacity="0.9" />
            <path d="M96 157 L104 157 L106 186 L100 193 L94 186 Z" fill="#8B1A1A" opacity="0.85" />
            {[168,180,192].map(y => <circle key={y} cx="100" cy={y} r="2" fill="#A89878" opacity="0.5" />)}
          </>}
          {/* Polo — body + fold-down collar + placket buttons */}
          {shirtStyle === 11 && <>
            <path d="M18 240 L30 160 Q56 148 82 146 L118 146 Q144 148 170 160 L182 240 Z" fill={`url(#shirtG-${h})`} />
            <path d="M83 146 L78 135 L88 140 L100 137 L100 152 Z" fill={shirtColor} opacity="0.88" />
            <path d="M117 146 L122 135 L112 140 L100 137 L100 152 Z" fill={shirtColor} opacity="0.88" />
            <line x1="100" y1="152" x2="100" y2="180" stroke="white" strokeWidth="1.5" opacity="0.25" />
            {[156,164,172].map(y => <circle key={y} cx="100" cy={y} r="1.8" fill="white" opacity="0.35" />)}
          </>}
          {/* Jersey — sleeveless, number, side stripes; tapered arm shape avoids flat-slab appearance */}
          {shirtStyle === 12 && <>
            <path d="M54 240 L60 158 L76 146 L124 146 L140 158 L146 240 Z" fill={`url(#shirtG-${h})`} />
            <path d="M54 240 L60 158 L72 154 L72 240 Z" fill="white" opacity="0.28" />
            <path d="M146 240 L140 158 L128 154 L128 240 Z" fill="white" opacity="0.28" />
            <text x="100" y="204" textAnchor="middle" fill="white" fontSize="34" fontWeight="bold" opacity="0.6" fontFamily="serif">23</text>
            {/* Arm shaping overlays — taper exposed skin to rounded limb silhouette */}
            <path d="M20 240 L28 154 L40 150 L40 240 Z" fill={skin} opacity="0.88" />
            <path d="M180 240 L172 154 L160 150 L160 240 Z" fill={skin} opacity="0.88" />
          </>}
          {/* Military jacket — lapels, epaulettes, cargo pockets, medals */}
          {shirtStyle === 13 && <>
            <path d="M18 240 L30 158 Q55 146 80 144 L120 144 Q145 146 170 158 L182 240 Z" fill={`url(#shirtG-${h})`} />
            <path d="M80 144 L70 158 L84 168 L92 155 Z" fill={shirtColor} opacity="0.85" />
            <path d="M120 144 L130 158 L116 168 L108 155 Z" fill={shirtColor} opacity="0.85" />
            <rect x="60" y="147" width="18" height="7" fill={shirtColor} opacity="0.75" rx="2" />
            <rect x="122" y="147" width="18" height="7" fill={shirtColor} opacity="0.75" rx="2" />
            <rect x="68" y="168" width="24" height="19" fill={shirtColor} opacity="0.4" rx="2" />
            <rect x="108" y="168" width="24" height="19" fill={shirtColor} opacity="0.4" rx="2" />
            {[176,186,196].map(y => <circle key={y} cx="92" cy={y} r="2.5" fill="#D4A820" opacity="0.7" />)}
          </>}
        </>
      )}

      {/* Bottom fill: avataaars shirts end at y≈212; extend to portrait bottom, width matches skin base */}
      {!baby && shirtStyle <= 7 && (
        <rect x="20" y="207" width="160" height="33" fill={`url(#shirtG-${h})`} />
      )}

      {/* ── Neck ── */}
      {!baby && (
        <path d={`M88,${HY+HR-8} Q100,${HY+HR+2} 112,${HY+HR-8} L114,150 Q100,154 86,150 Z`} fill={skin} />
      )}

      {/* ── Head ── */}
      <circle cx="100" cy={HY} r={HR} fill={skin} />

      {/* ── Hair — avataaars paths (MIT) scaled to 200×240 canvas ── */}
      {!baby && (() => {
        const C = HC;
        switch (hairStyle) {
          // Flat top fade (avataaars ShortHairShortFlat)
          case 0: return <g transform="translate(0,14) scale(0.7576)"><path d={HAIR_PATHS.shortFlat} fill={C} /></g>;
          // Long bob (avataaars LongHairBob, inner translate 39,19)
          case 1: return <g transform="translate(0,14) scale(0.7576)"><g transform="translate(39,19)"><path d={HAIR_PATHS.bob} fill={C} /></g></g>;
          // Afro (custom) — wide dome ending at forehead, not covering eyes
          // Apex lowered to HY-HR-26 (y=8 with HY=82,HR=48) to stay inside viewport; base raised to HY-HR+18 to meet head surface
          case 2: return <path d={`M${100-HR+4},${HY-HR+18} C${100-HR-20},${HY-HR-4} ${100-HR+2},${HY-HR-22} 100,${HY-HR-26} C${100+HR-2},${HY-HR-22} ${100+HR+20},${HY-HR-4} ${100+HR-4},${HY-HR+18} Q100,${HY-HR+26} ${100-HR+4},${HY-HR+18} Z`} fill={C} />;
          // Short wave (avataaars ShortHairShortWaved)
          case 3: return <g transform="translate(0,14) scale(0.7576)"><path d={HAIR_PATHS.shortWaved} fill={C} /></g>;
          // Caesar cut — direct flat-cap path, same coord system as other custom cuts
          case 4: return <path d={`M${100-HR+4},${HY-HR+20} C${100-HR-8},${HY-HR+4} ${100-8},${HY-HR-8} 100,${HY-HR-10} C${100+8},${HY-HR-8} ${100+HR+8},${HY-HR+4} ${100+HR-4},${HY-HR+20} Q100,${HY-HR+28} ${100-HR+4},${HY-HR+20} Z`} fill={C} />;
          // Mohawk (custom) — wide central strip, shaved sides implied
          case 5: return <path d={`M${100-14},${HY-HR+10} C${100-16},${HY-HR-8} ${100-10},${HY-HR-28} 100,${HY-HR-40} C${100+10},${HY-HR-28} ${100+16},${HY-HR-8} ${100+14},${HY-HR+10} C${100+8},${HY-HR+18} ${100-8},${HY-HR+18} Z`} fill={C} />;
          // Long straight (avataaars LongHairStraight, inner translate 59,18)
          case 6: return <g transform="translate(0,14) scale(0.7576)"><g transform="translate(59,18)"><path d={HAIR_PATHS.longStraight} fill={C} /></g></g>;
          // Top bun (avataaars LongHairBun)
          case 7: return <g transform="translate(0,14) scale(0.7576)"><path d={HAIR_PATHS.bun} fill={C} /></g>;
          // Frizzle (avataaars ShortHairFrizzle)
          case 8: return <g transform="translate(0,14) scale(0.7576)"><path d={HAIR_PATHS.frizzle} fill={C} /></g>;
          // Pixie (custom) — short all-around cap ending above brows
          case 9: return <path d={`M${100-HR+8},${HY-HR+12} C${100-HR+2},${HY-HR-6} ${100-14},${HY-HR-20} 100,${HY-HR-22} C${100+14},${HY-HR-20} ${100+HR-2},${HY-HR-6} ${100+HR-8},${HY-HR+12} Q100,${HY-HR+22} ${100-HR+8},${HY-HR+12} Z`} fill={C} />;
          // High bun (custom) — side sweeps + round bun circle on top
          case 10: return <><path d={`M${100-HR+12},${HY-HR+14} Q${100-20},${HY-HR-4} ${100-6},${HY-HR-20} Q100,${HY-HR-26} ${100+6},${HY-HR-20} Q${100+20},${HY-HR-4} ${100+HR-12},${HY-HR+14} Q100,${HY-HR+22} ${100-HR+12},${HY-HR+14} Z`} fill={C} /><circle cx="100" cy={HY-HR-28} r="20" fill={C} /></>;
          // Undercut (custom) — long top only, shaved sides implied
          case 11: return <path d={`M${100-18},${HY-HR+10} C${100-22},${HY-HR-8} ${100-14},${HY-HR-30} 100,${HY-HR-34} C${100+14},${HY-HR-30} ${100+22},${HY-HR-8} ${100+18},${HY-HR+10} C${100+10},${HY-HR+20} ${100-10},${HY-HR+20} Z`} fill={C} />;
          // Loose curls (custom) — side-only arcs leave face visible
          case 12: return (
            <>
              {/* Left curl mass — exterior of left side only */}
              <path d={`M${100-HR-6},${HY+10} C${100-HR-14},${HY-HR+8} ${100-HR+2},${HY-HR-18} ${100-10},${HY-HR-20} Q${100-4},${HY-HR-24} 100,${HY-HR-24} L100,${HY-HR-12} C${100-8},${HY-HR-12} ${100-HR+8},${HY-HR+4} ${100-HR-2},${HY+16} C${100-HR-6},${HY+28} ${100-HR-8},${HY+44} ${100-HR},${HY+52} Q${100-HR+4},${HY+56} ${100-HR},${HY+52} Z`} fill={C} />
              {/* Right curl mass */}
              <path d={`M${100+HR+6},${HY+10} C${100+HR+14},${HY-HR+8} ${100+HR-2},${HY-HR-18} ${100+10},${HY-HR-20} Q${100+4},${HY-HR-24} 100,${HY-HR-24} L100,${HY-HR-12} C${100+8},${HY-HR-12} ${100+HR-8},${HY-HR+4} ${100+HR+2},${HY+16} C${100+HR+6},${HY+28} ${100+HR+8},${HY+44} ${100+HR},${HY+52} Q${100+HR-4},${HY+56} ${100+HR},${HY+52} Z`} fill={C} />
              {/* Top cap connecting the two sides */}
              <path d={`M${100-10},${HY-HR-20} C${100-HR+6},${HY-HR-16} ${100-HR+4},${HY-HR+6} ${100-HR+6},${HY+10} Q100,${HY-HR-4} ${100+HR-6},${HY+10} C${100+HR-4},${HY-HR+6} ${100+HR-6},${HY-HR-16} ${100+10},${HY-HR-20} Q100,${HY-HR-28} ${100-10},${HY-HR-20} Z`} fill={C} />
            </>
          );
          // Braids (custom) — scalp cap only, face not covered; falling braid tails on sides
          case 13: return (
            <>
              {/* Scalp cap — top half of head only, closes back through top of head so face is not filled */}
              <path d={`M${100-HR-3},${HY+10} C${100-HR-8},${HY-HR+4} ${100-HR+3},${HY-HR-16} 100,${HY-HR-18} C${100+HR-3},${HY-HR-16} ${100+HR+8},${HY-HR+4} ${100+HR+3},${HY+10} Q${100+HR},${HY+4} 100,${HY+2} Q${100-HR},${HY+4} ${100-HR-3},${HY+10} Z`} fill={C} />
              {/* Left braid tail */}
              <rect x={100-HR-6} y={HY+8} width="14" height="70" rx="7" fill={C} />
              {/* Right braid tail */}
              <rect x={100+HR-8} y={HY+8} width="14" height="70" rx="7" fill={C} />
              {/* Braid texture lines */}
              <path d={`M${100-14},${HY-HR+4} Q${100-8},${HY} ${100-12},${HY+20} M100,${HY-HR} Q100,${HY+4} 100,${HY+20} M${100+14},${HY-HR+4} Q${100+8},${HY} ${100+12},${HY+20}`} stroke={C} strokeWidth="2" fill="none" opacity="0.4" />
            </>
          );
          // Double buns (custom) — center bridge closes scalp gap between the two sweeps
          case 14: return (
            <>
              {/* Left sweep */}
              <path d={`M${100-HR+6},${HY+10} Q${100-HR-2},${HY-HR+14} ${100-36},${HY-HR+2} L${100-20},${HY-HR-2} Q${100-20},${HY-HR+14} ${100-14},${HY+12} Z`} fill={C} />
              {/* Right sweep */}
              <path d={`M${100+HR-6},${HY+10} Q${100+HR+2},${HY-HR+14} ${100+36},${HY-HR+2} L${100+20},${HY-HR-2} Q${100+20},${HY-HR+14} ${100+14},${HY+12} Z`} fill={C} />
              {/* Center scalp bridge — fills the 28px gap between sweeps */}
              <rect x={100-14} y={HY-HR} width="28" height="16" rx="8" fill={C} />
              {/* Left bun circle */}
              <circle cx={100-28} cy={HY-HR-10} r="16" fill={C} />
              {/* Right bun circle */}
              <circle cx={100+28} cy={HY-HR-10} r="16" fill={C} />
            </>
          );
          default: return <g transform="translate(0,14) scale(0.7576)"><path d={HAIR_PATHS.shortFlat} fill={C} /></g>;
        }
      })()}
      {baby && (
        <g stroke={hairColor} strokeWidth="3" fill="none" strokeLinecap="round">
          <path d={`M90,${HY-HR+2} Q86,${HY-HR-12} 91,${HY-HR-20}`} />
          <path d={`M100,${HY-HR} Q100,${HY-HR-16} 100,${HY-HR-24}`} />
          <path d={`M110,${HY-HR+2} Q114,${HY-HR-12} 109,${HY-HR-20}`} />
        </g>
      )}

      {/* ── Brows ── */}
      {!baby && (
        <g stroke={hairColor} strokeWidth="1.6" strokeLinecap="round" fill="none" opacity="0.9">
          <path d={`M81,${HY-14} Q87,${HY-17} 93,${HY-14}`} />
          <path d={`M107,${HY-14} Q113,${HY-17} 119,${HY-14}`} />
        </g>
      )}

      {/* ── Eyes ── */}
      <ellipse cx="87" cy={HY-5} rx={baby?7:5.5} ry={baby?6:4.5} fill="white" />
      <ellipse cx="113" cy={HY-5} rx={baby?7:5.5} ry={baby?6:4.5} fill="white" />
      <circle cx="87" cy={HY-5} r={baby?4:3} fill={eyeColor} />
      <circle cx="113" cy={HY-5} r={baby?4:3} fill={eyeColor} />
      <circle cx="88.5" cy={HY-6.5} r={baby?1.5:1} fill="white" opacity="0.8" />
      <circle cx="114.5" cy={HY-6.5} r={baby?1.5:1} fill="white" opacity="0.8" />

      {/* ── Nose ── */}
      <path d={`M97,${HY+5} Q100,${HY+12} 103,${HY+5}`} stroke={INK_MUTED} strokeWidth="1.2" fill="none" opacity="0.5" />

      {/* ── Cheeks ── */}
      <circle cx="76" cy={HY+10} r="9" fill="#E88888" opacity="0.14" />
      <circle cx="124" cy={HY+10} r="9" fill="#E88888" opacity="0.14" />

      {/* ── Mouth ── */}
      <path d={`M91,${HY+20} Q100,${HY+27} 109,${HY+20}`} stroke={INK_SOFT} strokeWidth="1.8" fill="none" strokeLinecap="round" />

      {/* ── Elder lines ── */}
      {elder && (
        <g stroke={INK_MUTED} strokeWidth="0.7" opacity="0.38" fill="none">
          <path d={`M88,${HY+22} Q91,${HY+26} 94,${HY+22}`} />
          <path d={`M106,${HY+22} Q109,${HY+26} 112,${HY+22}`} />
          <path d={`M80,${HY-2} Q77,${HY+5} 80,${HY+11}`} />
          <path d={`M120,${HY-2} Q123,${HY+5} 120,${HY+11}`} />
        </g>
      )}
    </svg>
  );
}

export function EventScene({ kind = "garden", width = 300, height = 120 }) {
  const scenes = {
    garden: { sky: "#8BA888", ground: "#5C7A55", accent: "#D4B070" },
    harbor: { sky: "#6B8CA8", ground: "#2E4870", accent: "#D4B070" },
    market: { sky: "#C9986A", ground: "#8A6328", accent: "#F4D88A" },
    school: { sky: "#A8B8C8", ground: "#4A5568", accent: "#D4B070" },
    love: { sky: "#C88A8A", ground: "#6E1F2A", accent: "#F4D88A" },
    work: { sky: "#8A9AAA", ground: "#3A4A5A", accent: "#D4B070" },
    cafe: { sky: "#C9B89A", ground: "#6E5A3A", accent: "#F4D88A" },
    mountain: { sky: "#7A9AAA", ground: "#4A6A5A", accent: "#D4B070" },
    wealth: { sky: "#2A2218", ground: "#1A1208", accent: "#D4B070" },
    born: { sky: "#F4E6C0", ground: "#E8DCC4", accent: "#D4B070" },
    blossom: { sky: "#C8A8B8", ground: "#8A6878", accent: "#F4D88A" },
    elder: { sky: "#A89888", ground: "#6E5A4A", accent: "#D4B070" },
  };
  const s = scenes[kind] || scenes.garden;
  return (
    <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} style={{ display: "block", margin: "0 auto", borderRadius: 8 }}>
      <rect width={width} height={height * 0.6} fill={s.sky} />
      <rect y={height * 0.6} width={width} height={height * 0.4} fill={s.ground} />
      <circle cx={width * 0.8} cy={height * 0.25} r={12} fill={s.accent} opacity="0.6" />
      <path d={`M0 ${height * 0.55} Q${width * 0.3} ${height * 0.45} ${width * 0.5} ${height * 0.58} Q${width * 0.7} ${height * 0.65} ${width} ${height * 0.55}`} fill={s.ground} opacity="0.7" />
    </svg>
  );
}

export function SectionIllustration({ name, size = 80 }) {
  const scenes = {
    career: (
      <g>
        <rect x="15" y="45" width="25" height="20" rx="3" fill="#00bcd4" stroke="#006064" strokeWidth="2" />
        <path d="M22 45 L22 40 Q27.5 35 33 40 L33 45" fill="none" stroke="#006064" strokeWidth="2" />
        <path d="M50 30 L50 65 M44 30 L56 30 M46 38 L54 38" stroke="#00bcd4" strokeWidth="2" fill="none" />
        <path d="M62 70 L62 40 L68 35 L74 40 L74 70 M78 70 L78 50 L82 47 L86 50 L86 70 M58 70 L90 70" fill="#004d40" stroke="#006064" strokeWidth="1.5" />
      </g>
    ),
    crime: (
      <g>
        <g stroke="#ffd700" strokeWidth="2.5" fill="none">
          <path d="M15 25 L15 75 M25 25 L25 75 M35 25 L35 75 M10 25 L40 25 M10 75 L40 75" />
        </g>
        <circle cx="65" cy="45" r="12" fill="#ffd700" />
        <rect x="57" y="50" width="16" height="6" fill="#333" rx="2" />
        <rect x="55" y="65" width="22" height="14" rx="2" fill="#2e7d32" stroke="#1b5e20" strokeWidth="1.5" />
      </g>
    ),
    relationships: (
      <g>
        <circle cx="30" cy="45" r="12" fill="#e91e63" stroke="#880e4f" strokeWidth="2" />
        <circle cx="70" cy="45" r="12" fill="#f06292" stroke="#880e4f" strokeWidth="2" />
        <path d="M45 55 L50 65 L55 55 Q50 45 45 55 Z" fill="#ff1744" />
      </g>
    ),
    activities: (
      <g>
        <rect x="12" y="40" width="20" height="20" rx="3" fill="#9c27b0" stroke="#4a148c" strokeWidth="2" />
        <circle cx="18" cy="46" r="1.5" fill="#fff" />
        <circle cx="22" cy="50" r="1.5" fill="#fff" />
        <circle cx="26" cy="54" r="1.5" fill="#fff" />
        <path d="M75 65 L78 40 L81 40 L84 65 Z" fill="none" stroke="#ce93d8" strokeWidth="2" />
        <path d="M73 65 L86 65" stroke="#ce93d8" strokeWidth="2" />
      </g>
    ),
    wealth: (
      <g>
        <path d="M20 35 Q20 25 30 25 Q40 25 40 35 Q40 45 30 45 Q20 45 20 55 Q20 65 30 65 Q40 65 40 55" fill="none" stroke="#4caf50" strokeWidth="3" />
        <path d="M30 22 L30 68" stroke="#4caf50" strokeWidth="2" />
        <path d="M55 70 L55 45 L75 35 L95 45 L95 70 Z" fill="#388e3c" stroke="#1b5e20" strokeWidth="2" />
        <circle cx="65" cy="80" r="5" fill="#ffd700" stroke="#f9a825" strokeWidth="1.5" />
        <circle cx="75" cy="82" r="5" fill="#ffd700" stroke="#f9a825" strokeWidth="1.5" />
      </g>
    ),
    politics: (
      <g>
        <path d="M30 40 Q50 15 70 40 L70 45 L30 45 Z" fill="#1565c0" stroke="#0d47a1" strokeWidth="2" />
        <rect x="35" y="45" width="5" height="20" fill="#1976d2" />
        <rect x="47" y="45" width="5" height="20" fill="#1976d2" />
        <rect x="59" y="45" width="5" height="20" fill="#1976d2" />
        <rect x="28" y="65" width="44" height="5" fill="#0d47a1" />
        <path d="M78 30 L78 60 M78 30 L92 35 L78 40" fill="#d32f2f" stroke="#b71c1c" strokeWidth="1.5" />
      </g>
    ),
    fame: (
      <g>
        <path d="M50 15 L53 25 L64 25 L55 31 L58 42 L50 36 L42 42 L45 31 L36 25 L47 25 Z" fill="#ff9800" stroke="#e65100" strokeWidth="1.5" />
        <rect x="48" y="50" width="4" height="20" fill="#757575" />
        <circle cx="50" cy="48" r="6" fill="#424242" stroke="#616161" strokeWidth="1.5" />
        <circle cx="25" cy="80" r="3" fill="#ff9800" />
        <circle cx="75" cy="80" r="2.5" fill="#ffb74d" />
      </g>
    ),
    sports: (
      <g>
        <path d="M35 30 L35 55 L30 60 L40 60 Z" fill="#ffeb3b" stroke="#f57f17" strokeWidth="2" />
        <rect x="28" y="22" width="14" height="8" rx="2" fill="#fdd835" stroke="#f57f17" strokeWidth="1.5" />
        <path d="M60 40 Q70 30 80 40 Q80 55 70 60 Q60 55 60 40 Z" fill="#795548" stroke="#4e342e" strokeWidth="2" />
        <path d="M63 42 L77 58 M63 58 L77 42" stroke="#fff" strokeWidth="1.5" />
      </g>
    ),
    royalty: (
      <g>
        <path d="M30 45 L35 25 L40 40 L50 20 L60 40 L65 25 L70 45 Z" fill="#ffd700" stroke="#ff8f00" strokeWidth="2" />
        <rect x="30" y="45" width="40" height="6" rx="2" fill="#ffab00" />
        <rect x="48" y="55" width="4" height="30" fill="#8d6e63" />
        <circle cx="50" cy="53" r="4" fill="#ffd700" />
      </g>
    ),
    education: (
      <g>
        <path d="M25 35 L50 25 L75 35 L50 45 Z" fill="#333" stroke="#111" strokeWidth="1.5" />
        <rect x="45" y="35" width="10" height="4" fill="#333" />
        <path d="M70 37 L70 55" stroke="#ffd700" strokeWidth="1.5" />
        <rect x="20" y="55" width="18" height="22" rx="2" fill="#1565c0" stroke="#0d47a1" strokeWidth="1.5" />
        <rect x="24" y="58" width="18" height="22" rx="2" fill="#1976d2" stroke="#0d47a1" strokeWidth="1.5" />
        <rect x="28" y="61" width="18" height="22" rx="2" fill="#1e88e5" stroke="#0d47a1" strokeWidth="1.5" />
      </g>
    ),
    mafia: (
      <g>
        <path d="M30 50 Q30 35 50 35 Q70 35 70 50 L70 52 L30 52 Z" fill="#212121" stroke="#111" strokeWidth="1.5" />
        <rect x="25" y="52" width="50" height="4" rx="1" fill="#333" />
        <rect x="60" y="60" width="25" height="4" rx="2" fill="#795548" />
        <circle cx="87" cy="62" r="3" fill="#ff6e40" />
        <rect x="15" y="70" width="35" height="16" rx="2" fill="#2e7d32" stroke="#1b5e20" strokeWidth="1.5" />
      </g>
    ),
  };
  const scene = scenes[name];
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" style={{ display: "block" }}>
      <defs>
        <radialGradient id={`secBg-${name}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.05" />
          <stop offset="100%" stopColor="#000000" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="50" cy="50" r="50" fill={`url(#secBg-${name})`} />
      {scene || (
        <g>
          <path d="M50 20 L52 28 L60 28 L54 33 L56 40 L50 36 L44 40 L46 33 L40 28 L48 28 Z" fill="#b388ff" />
        </g>
      )}
    </svg>
  );
}

export function GoldRule({ label }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 10, margin: "16px 0" }}>
      <div style={{ flex: 1, height: 1, background: GOLD, opacity: 0.5 }} />
      {label && <span style={{ textTransform: "uppercase", letterSpacing: 2.5, fontWeight: 600, fontSize: 10, color: INK_MUTED }}>{label}</span>}
      <div style={{ flex: 1, height: 1, background: GOLD, opacity: 0.5 }} />
    </div>
  );
}

// ─── Tombstone (Death Screen) ────────────────────────────────────────────────

export function Tombstone({ size = 160 }) {
  return (
    <svg width={size} height={size * 1.2} viewBox="0 0 160 192" style={{ display: "block", margin: "0 auto" }}>
      <defs>
        <radialGradient id="tombBg" cx="50%" cy="30%" r="60%">
          <stop offset="0%" stopColor="#2A2218" stopOpacity="0.3" />
          <stop offset="100%" stopColor="#0a0805" stopOpacity="0.6" />
        </radialGradient>
      </defs>
      <rect width="160" height="192" fill="url(#tombBg)" rx="8" />
      {/* Ground */}
      <path d="M0 165 Q40 158 80 162 Q120 166 160 160 L160 192 L0 192 Z" fill="#3A5A30" opacity="0.7" />
      <path d="M0 170 Q50 164 100 168 Q140 172 160 166 L160 192 L0 192 Z" fill="#2A4A20" />
      {/* Tombstone */}
      <path d="M50 165 L50 85 Q50 60 80 60 Q110 60 110 85 L110 165 Z" fill="#8A8070" stroke="#6A6050" strokeWidth="1.5" />
      <path d="M55 165 L55 88 Q55 67 80 67 Q105 67 105 88 L105 165 Z" fill="#9A9080" />
      {/* Cross */}
      <rect x="76" y="78" width="8" height="40" fill={GOLD_DEEP} rx="1" />
      <rect x="66" y="90" width="28" height="8" fill={GOLD_DEEP} rx="1" />
      {/* RIP text */}
      <text x="80" y="140" textAnchor="middle" fill={GOLD_DEEP} fontSize="10" fontFamily="serif" fontStyle="italic">R.I.P.</text>
      {/* Flowers */}
      <circle cx="42" cy="162" r="4" fill="#C88A8A" opacity="0.8" />
      <circle cx="38" cy="158" r="3" fill="#D4A0A0" opacity="0.7" />
      <circle cx="46" cy="158" r="3" fill="#B07070" opacity="0.7" />
      <path d="M42 162 L42 172" stroke="#5A7A50" strokeWidth="1.5" />
      <circle cx="118" cy="160" r="4" fill="#C8A888" opacity="0.8" />
      <circle cx="114" cy="156" r="3" fill="#D4B898" opacity="0.7" />
      <path d="M118 160 L118 170" stroke="#5A7A50" strokeWidth="1.5" />
      {/* Moon */}
      <circle cx="130" cy="30" r="12" fill="#F4E6C0" opacity="0.8" />
      <circle cx="134" cy="28" r="10" fill="#2A2218" opacity="0.6" />
      {/* Stars */}
      <circle cx="30" cy="20" r="1.5" fill="#F4E6C0" opacity="0.6" />
      <circle cx="50" cy="35" r="1" fill="#F4E6C0" opacity="0.4" />
      <circle cx="20" cy="45" r="1.2" fill="#F4E6C0" opacity="0.5" />
      <circle cx="140" cy="50" r="1" fill="#F4E6C0" opacity="0.4" />
    </svg>
  );
}

// ─── Open Book (Recap Screen) ────────────────────────────────────────────────

export function OpenBook({ size = 140 }) {
  return (
    <svg width={size} height={size * 0.7} viewBox="0 0 200 140" style={{ display: "block", margin: "0 auto" }}>
      {/* Left page */}
      <path d="M20 20 L95 25 L95 125 L20 120 Z" fill="#FFF8F0" stroke="#C8B898" strokeWidth="1.5" />
      {/* Right page */}
      <path d="M105 25 L180 20 L180 120 L105 125 Z" fill="#FFF8F0" stroke="#C8B898" strokeWidth="1.5" />
      {/* Spine */}
      <path d="M95 25 Q100 20 105 25 L105 125 Q100 130 95 125 Z" fill="#D4C4A8" stroke="#B8A888" strokeWidth="1" />
      {/* Text lines left */}
      <line x1="30" y1="40" x2="85" y2="42" stroke="#C8B898" strokeWidth="1" opacity="0.6" />
      <line x1="30" y1="52" x2="80" y2="54" stroke="#C8B898" strokeWidth="1" opacity="0.5" />
      <line x1="30" y1="64" x2="82" y2="66" stroke="#C8B898" strokeWidth="1" opacity="0.6" />
      <line x1="30" y1="76" x2="75" y2="78" stroke="#C8B898" strokeWidth="1" opacity="0.4" />
      <line x1="30" y1="88" x2="83" y2="90" stroke="#C8B898" strokeWidth="1" opacity="0.5" />
      <line x1="30" y1="100" x2="70" y2="102" stroke="#C8B898" strokeWidth="1" opacity="0.4" />
      {/* Text lines right */}
      <line x1="115" y1="42" x2="170" y2="40" stroke="#C8B898" strokeWidth="1" opacity="0.6" />
      <line x1="115" y1="54" x2="165" y2="52" stroke="#C8B898" strokeWidth="1" opacity="0.5" />
      <line x1="115" y1="66" x2="168" y2="64" stroke="#C8B898" strokeWidth="1" opacity="0.6" />
      <line x1="115" y1="78" x2="160" y2="76" stroke="#C8B898" strokeWidth="1" opacity="0.4" />
      <line x1="115" y1="90" x2="167" y2="88" stroke="#C8B898" strokeWidth="1" opacity="0.5" />
      {/* Bookmark ribbon */}
      <path d="M155 18 L155 45 L160 40 L165 45 L165 18" fill={MAROON} opacity="0.8" />
      {/* Decorative initial */}
      <text x="35" y="42" fill={GOLD_DEEP} fontSize="14" fontFamily="serif" fontWeight="bold" opacity="0.7">T</text>
    </svg>
  );
}

// ─── Trophy (Achievements) ───────────────────────────────────────────────────

export function Trophy({ size = 80 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 80 80" style={{ display: "block", margin: "0 auto" }}>
      {/* Cup */}
      <path d="M25 15 L55 15 L52 45 Q50 55 40 55 Q30 55 28 45 Z" fill={GOLD} stroke={GOLD_DEEP} strokeWidth="1.5" />
      {/* Handles */}
      <path d="M25 20 Q15 20 15 30 Q15 38 25 38" fill="none" stroke={GOLD_DEEP} strokeWidth="2" />
      <path d="M55 20 Q65 20 65 30 Q65 38 55 38" fill="none" stroke={GOLD_DEEP} strokeWidth="2" />
      {/* Stem */}
      <rect x="37" y="55" width="6" height="10" fill={GOLD_DEEP} />
      {/* Base */}
      <ellipse cx="40" cy="68" rx="14" ry="4" fill={GOLD_DEEP} />
      <ellipse cx="40" cy="66" rx="12" ry="3" fill={GOLD} />
      {/* Star */}
      <path d="M40 24 L42 30 L48 30 L43 34 L45 40 L40 36 L35 40 L37 34 L32 30 L38 30 Z" fill="#FFF8E0" opacity="0.9" />
      {/* Shine */}
      <path d="M30 20 Q32 18 34 20" stroke="#FFF8E0" strokeWidth="1" fill="none" opacity="0.6" />
    </svg>
  );
}

// ─── Quill Pen (Writing/Events) ──────────────────────────────────────────────

export function QuillPen({ size = 60 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 60 60" style={{ display: "block", margin: "0 auto" }}>
      {/* Feather */}
      <path d="M45 5 Q35 15 30 30 Q28 36 26 40 L28 42 Q32 35 35 25 Q40 12 48 8 Z" fill="#E8DCC4" stroke="#B8A888" strokeWidth="0.8" />
      <path d="M45 5 Q42 10 38 18 Q35 24 32 30" stroke={GOLD_DEEP} strokeWidth="0.5" fill="none" />
      {/* Nib */}
      <path d="M26 40 L24 48 L28 42 Z" fill="#4A3520" />
      <path d="M24 48 L23 52" stroke="#4A3520" strokeWidth="0.8" />
      {/* Ink drops */}
      <circle cx="20" cy="54" r="1.5" fill={MAROON} opacity="0.6" />
      <circle cx="24" cy="56" r="1" fill={MAROON} opacity="0.4" />
    </svg>
  );
}

// ─── Hourglass (Age/Time) ────────────────────────────────────────────────────

export function Hourglass({ size = 60 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 60 80" style={{ display: "block", margin: "0 auto" }}>
      {/* Frame top */}
      <rect x="15" y="5" width="30" height="4" rx="2" fill={GOLD_DEEP} />
      {/* Frame bottom */}
      <rect x="15" y="71" width="30" height="4" rx="2" fill={GOLD_DEEP} />
      {/* Glass top */}
      <path d="M18 9 L18 30 Q18 40 30 40 Q42 40 42 30 L42 9 Z" fill="none" stroke={GOLD} strokeWidth="1.5" />
      {/* Glass bottom */}
      <path d="M18 71 L18 50 Q18 40 30 40 Q42 40 42 50 L42 71 Z" fill="none" stroke={GOLD} strokeWidth="1.5" />
      {/* Sand top */}
      <path d="M22 12 L22 26 Q22 34 30 36 Q38 34 38 26 L38 12 Z" fill="#D4B070" opacity="0.4" />
      {/* Sand bottom */}
      <path d="M22 68 L22 58 Q22 50 30 48 Q38 50 38 58 L38 68 Z" fill="#D4B070" opacity="0.7" />
      {/* Sand stream */}
      <line x1="30" y1="36" x2="30" y2="48" stroke="#D4B070" strokeWidth="1.5" opacity="0.6" />
      {/* Decorative dots */}
      <circle cx="15" cy="40" r="1.5" fill={GOLD_DEEP} opacity="0.5" />
      <circle cx="45" cy="40" r="1.5" fill={GOLD_DEEP} opacity="0.5" />
    </svg>
  );
}

// ─── Scroll (Event Banner) ───────────────────────────────────────────────────

export function Scroll({ size = 200, children }) {
  return (
    <div style={{ position: "relative", display: "inline-block" }}>
      <svg width={size} height={size * 0.4} viewBox="0 0 200 80" style={{ display: "block" }}>
        {/* Scroll body */}
        <path d="M15 15 L185 15 L185 65 L15 65 Z" fill="#FFF8F0" stroke="#C8B898" strokeWidth="1" />
        {/* Top curl */}
        <path d="M10 15 Q10 5 20 5 L180 5 Q190 5 190 15" fill="none" stroke="#C8B898" strokeWidth="1.5" />
        <ellipse cx="10" cy="15" rx="5" ry="8" fill="#E8DCC4" stroke="#C8B898" strokeWidth="1" />
        <ellipse cx="190" cy="15" rx="5" ry="8" fill="#E8DCC4" stroke="#C8B898" strokeWidth="1" />
        {/* Bottom curl */}
        <path d="M10 65 Q10 75 20 75 L180 75 Q190 75 190 65" fill="none" stroke="#C8B898" strokeWidth="1.5" />
        <ellipse cx="10" cy="65" rx="5" ry="8" fill="#E8DCC4" stroke="#C8B898" strokeWidth="1" />
        <ellipse cx="190" cy="65" rx="5" ry="8" fill="#E8DCC4" stroke="#C8B898" strokeWidth="1" />
      </svg>
    </div>
  );
}

// ─── Crown (Royalty/Achievement) ─────────────────────────────────────────────

export function Crown({ size = 60 }) {
  return (
    <svg width={size} height={size * 0.7} viewBox="0 0 60 42" style={{ display: "block", margin: "0 auto" }}>
      <path d="M8 30 L12 10 L20 22 L30 5 L40 22 L48 10 L52 30 Z" fill={GOLD} stroke={GOLD_DEEP} strokeWidth="1.5" />
      <rect x="8" y="30" width="44" height="6" rx="2" fill={GOLD_DEEP} />
      <circle cx="12" cy="10" r="2.5" fill="#FFF8E0" />
      <circle cx="30" cy="5" r="3" fill="#FFF8E0" />
      <circle cx="48" cy="10" r="2.5" fill="#FFF8E0" />
      <circle cx="20" cy="34" r="2" fill={MAROON} opacity="0.8" />
      <circle cx="30" cy="34" r="2.5" fill="#2E4A6E" opacity="0.8" />
      <circle cx="40" cy="34" r="2" fill={MAROON} opacity="0.8" />
    </svg>
  );
}

// ─── Compass Rose (Life Direction) ───────────────────────────────────────────

export function CompassRose({ size = 80 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 80 80" style={{ display: "block", margin: "0 auto" }}>
      <circle cx="40" cy="40" r="35" fill="none" stroke={GOLD} strokeWidth="1" opacity="0.5" />
      <circle cx="40" cy="40" r="28" fill="none" stroke={GOLD_DEEP} strokeWidth="0.5" opacity="0.3" />
      {/* N */}
      <path d="M40 8 L44 25 L40 20 L36 25 Z" fill={MAROON} />
      {/* S */}
      <path d="M40 72 L44 55 L40 60 L36 55 Z" fill={GOLD_DEEP} opacity="0.6" />
      {/* E */}
      <path d="M72 40 L55 44 L60 40 L55 36 Z" fill={GOLD_DEEP} opacity="0.6" />
      {/* W */}
      <path d="M8 40 L25 44 L20 40 L25 36 Z" fill={GOLD_DEEP} opacity="0.6" />
      {/* Center */}
      <circle cx="40" cy="40" r="4" fill={GOLD_DEEP} />
      <circle cx="40" cy="40" r="2" fill={GOLD} />
      {/* Tick marks */}
      <line x1="40" y1="6" x2="40" y2="10" stroke={GOLD_DEEP} strokeWidth="1" />
      <line x1="40" y1="70" x2="40" y2="74" stroke={GOLD_DEEP} strokeWidth="1" />
      <line x1="6" y1="40" x2="10" y2="40" stroke={GOLD_DEEP} strokeWidth="1" />
      <line x1="70" y1="40" x2="74" y2="40" stroke={GOLD_DEEP} strokeWidth="1" />
    </svg>
  );
}

// ─── Heart Locket (Relationships) ────────────────────────────────────────────

export function HeartLocket({ size = 60 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 60 60" style={{ display: "block", margin: "0 auto" }}>
      {/* Chain */}
      <path d="M20 5 Q30 0 40 5" fill="none" stroke={GOLD} strokeWidth="1.5" />
      {/* Heart shape */}
      <path d="M30 52 Q10 35 10 22 Q10 12 20 12 Q30 12 30 22 Q30 12 40 12 Q50 12 50 22 Q50 35 30 52 Z" fill={MAROON} stroke={GOLD_DEEP} strokeWidth="1.5" />
      {/* Inner detail */}
      <path d="M30 45 Q18 33 18 24 Q18 18 24 18 Q30 18 30 24 Q30 18 36 18 Q42 18 42 24 Q42 33 30 45 Z" fill="none" stroke={GOLD} strokeWidth="0.8" opacity="0.5" />
      {/* Keyhole */}
      <circle cx="30" cy="28" r="3" fill={GOLD_DEEP} opacity="0.6" />
      <rect x="29" y="30" width="2" height="6" fill={GOLD_DEEP} opacity="0.6" />
    </svg>
  );
}

// ─── Coin Stack (Wealth) ─────────────────────────────────────────────────────

export function CoinStack({ size = 60 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 60 60" style={{ display: "block", margin: "0 auto" }}>
      {/* Stack */}
      <ellipse cx="30" cy="50" rx="16" ry="5" fill={GOLD_DEEP} />
      <rect x="14" y="45" width="32" height="5" fill={GOLD} />
      <ellipse cx="30" cy="45" rx="16" ry="5" fill={GOLD} stroke={GOLD_DEEP} strokeWidth="0.8" />
      <rect x="14" y="38" width="32" height="7" fill={GOLD} />
      <ellipse cx="30" cy="38" rx="16" ry="5" fill="#D4C070" stroke={GOLD_DEEP} strokeWidth="0.8" />
      <rect x="14" y="31" width="32" height="7" fill="#D4C070" />
      <ellipse cx="30" cy="31" rx="16" ry="5" fill="#E4D080" stroke={GOLD_DEEP} strokeWidth="0.8" />
      {/* Top coin detail */}
      <circle cx="30" cy="31" r="8" fill="none" stroke={GOLD_DEEP} strokeWidth="0.8" />
      <text x="30" y="34" textAnchor="middle" fill={GOLD_DEEP} fontSize="8" fontFamily="serif" fontWeight="bold">§</text>
      {/* Floating coin */}
      <ellipse cx="42" cy="18" rx="8" ry="3" fill={GOLD} stroke={GOLD_DEEP} strokeWidth="0.8" transform="rotate(-15 42 18)" />
    </svg>
  );
}

// ─── Decorative Page Border ──────────────────────────────────────────────────

export function PageBorder({ width = "100%", height = 8 }) {
  return (
    <svg width={width} height={height} viewBox="0 0 400 8" preserveAspectRatio="none" style={{ display: "block", width: "100%" }}>
      <path d="M0 4 Q25 0 50 4 Q75 8 100 4 Q125 0 150 4 Q175 8 200 4 Q225 0 250 4 Q275 8 300 4 Q325 0 350 4 Q375 8 400 4" fill="none" stroke={GOLD} strokeWidth="1" opacity="0.4" />
      <circle cx="0" cy="4" r="2" fill={GOLD_DEEP} opacity="0.5" />
      <circle cx="200" cy="4" r="2.5" fill={GOLD_DEEP} opacity="0.6" />
      <circle cx="400" cy="4" r="2" fill={GOLD_DEEP} opacity="0.5" />
    </svg>
  );
}

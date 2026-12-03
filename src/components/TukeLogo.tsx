// Erb TUKE ako vektorový obrázok (SVG), obkreslený z oficiálneho loga.
// Farbu preberá z textu okolo (currentColor): na tmavom pozadí je biely, na svetlom čierny.
export function TukeLogo({ size = 35 }: { size?: number }) {
  return (
    <svg
      className="tuke-logo"
      width={size}
      height={size}
      viewBox="0 0 1181 1180"
      role="img"
      aria-label="TUKE"
    >
      <path
        fill="currentColor"
        fillRule="evenodd"
        d="M18 18 L19 807 L29 863 L39 896 L52 928 L71 965 L91 996 L128 1041 L154 1066 L190 1094 L215 1110 L250 1128 L280 1140 L309 1149 L347 1157 L383 1161 L796 1161 L832 1157 L890 1143 L933 1126 L975 1103 L1009 1079 L1029 1062 L1057 1034 L1078 1009 L1101 976 L1115 952 L1132 916 L1145 880 L1158 822 L1161 793 L1161 18Z M77 439 L380 439 L380 799 L799 799 L799 439 L1101 438 L1102 789 L1099 818 L1091 856 L1084 879 L1069 915 L1052 946 L1031 976 L1015 995 L977 1031 L946 1053 L907 1074 L873 1087 L838 1096 L791 1102 L389 1102 L361 1099 L323 1091 L295 1082 L267 1070 L233 1051 L209 1034 L177 1006 L160 988 L133 953 L116 925 L103 898 L91 866 L83 835 L77 790Z M77 78 L1101 77 L1102 379 L741 380 L741 740 L439 741 L438 380 L78 380Z"
      />
    </svg>
  );
}

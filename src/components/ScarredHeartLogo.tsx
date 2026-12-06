import React from 'react';

interface ScarredHeartLogoProps {
  className?: string;
  strokeColor?: string;
  sutureColor?: string;
  variant?: 'compact' | 'editorial';
  beating?: boolean;
  filledBlack?: boolean;
}

/**
 * immermensch emblem: a realistic anatomical human heart crossed by a
 * diagonal scar that is stitched and tied shut with crimson cord.
 */
export const ScarredHeartLogo: React.FC<ScarredHeartLogoProps> = ({
  className = 'w-8 h-8',
  strokeColor = 'currentColor',
  sutureColor = '#9E2427',
  variant = 'compact',
  beating = false,
  filledBlack = false,
}) => {
  const isEditorial = variant === 'editorial';
  const heartFill = filledBlack ? '#111113' : 'none';
  const innerVesselColor = filledBlack ? '#F2F0EC' : strokeColor;

  return (
    <svg
      viewBox="0 0 120 144"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`${beating ? 'animate-heartbeat ' : ''}${className}`}
      aria-hidden="true"
    >
      {/* Solid black silhouette underlayer when filledBlack is enabled */}
      {filledBlack && (
        <path
          d="M37 44V21C37 18.5 40 17 43 17C46 17 49 18.5 49 21V36C51 24 58 17 67 17C78 17 84 25 84 37C84 39 84 40 83 41C87 40 90 40.5 92 41C95 41.5 96.5 45 95 48C94 50 91 51.5 87 52C93 55 98 61 97 71C96.5 76 96 86 95 97C92 114 83 126 76 129C71 131 64 128.5 56 123C38 110 24.5 93 23 74C22 61 27 50 37 44Z"
          fill={heartFill}
        />
      )}

      {/* Superior Vena Cava */}
      <path
        d="M36 44V21C36 18.5 39 17 43 17C47 17 49 18.5 49 21V38"
        stroke={strokeColor}
        strokeWidth={isEditorial ? 1.8 : 2.6}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <ellipse
        cx="42.5"
        cy="19"
        rx="6.2"
        ry="2.2"
        stroke={filledBlack ? '#3E3C39' : strokeColor}
        strokeWidth={isEditorial ? 1.3 : 1.8}
      />

      {/* Aortic Arch + Three Superior Arterial Branches */}
      <path
        d="M49 44C49 27 56 17 67 17C78 17 84 25 84 37C84 42 82 46 80 49"
        stroke={strokeColor}
        strokeWidth={isEditorial ? 1.9 : 2.6}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M57 42C57 32 61 26 67 26C73 26 75 31 75 38"
        stroke={innerVesselColor}
        strokeWidth={isEditorial ? 1.4 : 2.1}
        strokeLinecap="round"
        opacity={filledBlack ? 0.35 : 1}
      />
      {/* Brachiocephalic, Left Common Carotid, Left Subclavian */}
      <path
        d="M58 19L55 9M63 17.5L61 8.5M68 17L68 8M73 18L74.5 9.5M78 21L82 13"
        stroke={strokeColor}
        strokeWidth={isEditorial ? 1.7 : 2.2}
        strokeLinecap="round"
      />

      {/* Pulmonary Trunk curving across */}
      <path
        d="M55 48C63 40 76 38 92 41C95 41.5 96.5 45 95 48C93.5 51 90 52 86 52C78 51 71 52 65 56"
        stroke={filledBlack ? '#3E3C39' : strokeColor}
        strokeWidth={isEditorial ? 1.8 : 2.5}
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Left Atrium Auricle (right side of drawing) */}
      <path
        d="M84 52C92 54 98 61 97 71C96.5 76 94 80 91 83"
        stroke={strokeColor}
        strokeWidth={isEditorial ? 1.8 : 2.5}
        strokeLinecap="round"
      />

      {/* Main Anatomical Heart Silhouette (Right Atrium + Ventricles + Apex) */}
      <path
        d="M37 44C27 50 22 61 23 74C24.5 93 38 110 56 123C64 128.5 71 131 76 129C83 126 92 114 95 97C97 86 96 76 92 67"
        stroke={strokeColor}
        strokeWidth={isEditorial ? 2 : 2.8}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Right Atrium inner contour */}
      <path
        d="M49 43C42 48 36 56 34 66"
        stroke={strokeColor}
        strokeWidth={isEditorial ? 1.4 : 2}
        strokeLinecap="round"
      />

      {/* Coronary vessels & anatomical shading lines for editorial precision */}
      {isEditorial && (
        <g opacity="0.58">
          <path
            d="M41 62C46 72 52 85 57 101M47 75C41 80 37 86 35 92M52 87C46 93 44 100 44 106"
            stroke={strokeColor}
            strokeWidth="1.15"
            strokeLinecap="round"
          />
          <path
            d="M78 60C82 72 82 86 78 103M81 74C86 79 89 85 89 92M79 89C75 96 71 102 68 109"
            stroke={strokeColor}
            strokeWidth="1.15"
            strokeLinecap="round"
          />
          {/* Fine engraving hatch lines along ventricular curve */}
          <path
            d="M28 73L33 74M29 80L35 81M32 88L38 89M37 96L43 96M44 104L50 104M51 112L57 111"
            stroke={strokeColor}
            strokeWidth="0.9"
            strokeLinecap="round"
          />
          <path
            d="M89 72L93 71M88 81L93 80M86 90L91 89M83 99L88 98M78 108L84 107"
            stroke={strokeColor}
            strokeWidth="0.9"
            strokeLinecap="round"
          />
        </g>
      )}

      {/* The Scar Line — deep diagonal healing seam across the heart */}
      <path
        d="M36 96C49 85 64 72 82 54"
        stroke={strokeColor}
        strokeWidth={isEditorial ? 1.6 : 2.1}
        strokeLinecap="round"
        strokeDasharray={isEditorial ? '2 2.5' : undefined}
        opacity="0.7"
      />

      {/* Crimson Suture Stitches binding the scar */}
      <g stroke={sutureColor} strokeLinecap="round" strokeLinejoin="round">
        {/* Main suture spine */}
        <path
          d="M35 97C49 86 64 72 83 53"
          strokeWidth={isEditorial ? 1.7 : 2.2}
        />
        {/* Cross-stitch ties along the scar */}
        <path
          d="M38 89L45 96M44 83L52 90M51 77L59 84M64 65L72 72M71 58L79 65M77 52L84 58"
          strokeWidth={isEditorial ? 2 : 2.6}
        />

        {/* Central Tied Knot & Loose Hanging Cord Loops (the scar tied shut) */}
        <circle cx="59.5" cy="74.5" r={isEditorial ? 2.6 : 3.2} fill={sutureColor} />
        {/* Left bow loop */}
        <path
          d="M59 74C52 68 45 71 47 77C49 81 55 78 59 75"
          strokeWidth={isEditorial ? 2 : 2.5}
          fill="none"
        />
        {/* Right bow loop */}
        <path
          d="M60 74C67 69 74 73 71 79C69 83 63 79 60 75"
          strokeWidth={isEditorial ? 2 : 2.5}
          fill="none"
        />
        {/* Two loose tied cord tails trailing down */}
        <path
          d="M59 76C56 85 52 95 49 107"
          strokeWidth={isEditorial ? 1.8 : 2.3}
        />
        <path
          d="M60.5 76C64 84 67 93 69 102"
          strokeWidth={isEditorial ? 1.8 : 2.3}
        />
      </g>
    </svg>
  );
};

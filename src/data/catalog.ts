import { Language } from './translations';

export type GarmentSize = 'S' | 'M' | 'L' | 'XL';

export interface BilingualText {
  en: string;
  vi: string;
}

export interface SizeMeasurement {
  size: GarmentSize;
  vnHeightWeight: string;
  chestCm: string;
  lengthCm: string;
  shoulderCm: string;
  sleeveCm: string;
}

export interface FitProfile {
  id: string;
  label: string;
  heightDisplay: string;
  weightKg: number;
  recommendedSize: GarmentSize;
  drapeNote: BilingualText;
}

export interface TactileSpecs {
  fabricWeight: BilingualText;
  yarnAndMill: BilingualText;
  wovenLabel: BilingualText;
  redStitchDetail: BilingualText;
  hardwareSpec: BilingualText;
}

export interface DropPiece {
  id: string;
  editionNumber: string;
  editionTotal: number;
  remainingCount: number;
  sku: string;
  name: string;
  lookTitle: BilingualText;
  priceVnd: number;
  colorway: BilingualText;
  fabricBadge: BilingualText;
  image: string;
  imageAlt: string;
  macroImage: string;
  macroCaption: BilingualText;
  fitReelImage: string;
  fitReelLocation: BilingualText;
  pairedPieceId: string;
  pairedRole: BilingualText;
  storyNote: BilingualText;
  tactileSpecs: TactileSpecs;
  sizes: GarmentSize[];
  sizeGuide: SizeMeasurement[];
  fitProfiles: FitProfile[];
}

export interface FilmReel {
  id: string;
  index: BilingualText;
  title: BilingualText;
  location: BilingualText;
  stockNote: BilingualText;
  caption: BilingualText;
  image: string;
  imageAlt: string;
  linkedPieceId: string;
}

export function tText(text: BilingualText, lang: Language): string {
  return text[lang];
}

export const PACKAGING_IMAGE =
  '/src/assets/images/packaging_artifact_box_1796485535148.jpg';

export const PACKAGING_ARTIFACTS = [
  {
    index: '01',
    title: {
      en: 'Raw Cotton Garment Dust Bag',
      vi: 'Túi Vải Rút Cotton Mộc',
    },
    detail: {
      en: '320 GSM unbleached charcoal drawstring pouch with oxidized brass cord tips.',
      vi: 'Túi vải cotton thô màu than 320 GSM dây rút đầu đồng đánh xước.',
    },
  },
  {
    index: '02',
    title: {
      en: 'Serialized Brass-Eyelet Hangtag',
      vi: 'Thẻ Bài Khoen Đồng Đánh Số',
    },
    detail: {
      en: 'Hand-stamped edition number (e.g., 014 / 050) tied with waxed crimson suture cord.',
      vi: 'Đóng số thứ tự thủ công (VD: 014 / 050), buộc bằng dây sáp đỏ thẫm.',
    },
  },
  {
    index: '03',
    title: {
      en: 'Cotton Care & Lifetime Mending Card',
      vi: 'Thẻ Bảo Quản & Khâu Sửa Trọn Đời',
    },
    detail: {
      en: 'Cold-wash guide plus complimentary red-stitch seam repair at our Hanoi studio.',
      vi: 'Hướng dẫn giặt lạnh kèm phiếu bảo hành khâu sửa chỉ đỏ miễn phí tại Hà Nội.',
    },
  },
];

export const FILM_REELS: FilmReel[] = [
  {
    id: 'reel-old-quarter',
    index: { en: 'Reel 01', vi: 'Cuộn 01' },
    title: {
      en: 'Old Quarter Dusk · 520 GSM Drape',
      vi: 'Chiều Phố Cổ · Phom Nỉ 520 GSM',
    },
    location: { en: 'Hang Buom, Hanoi · 18:40', vi: 'Hàng Buồm, Hà Nội · 18:40' },
    stockNote: {
      en: '16mm Handheld · Natural Tungsten',
      vi: 'Phim 16mm Cầm Tay · Ánh Đèn Phố',
    },
    caption: {
      en: 'Heavy 520 GSM loopback French terry holding boxy shoulder architecture in damp street air.',
      vi: 'Nỉ chân cua 520 GSM đứng phom vai vuông vức giữa hơi ẩm chiều mưa phố cổ Hà Nội.',
    },
    image: '/src/assets/images/hanoi_film_loop_01_1796485532071.jpg',
    imageAlt:
      'Handheld 16mm street lookbook frame in Hanoi Old Quarter at dusk showing oversized faded-black 520 GSM hoodie with crimson seams in motion',
    linkedPieceId: 'suture-heavy-hoodie',
  },
  {
    id: 'reel-twilight-alley',
    index: { en: 'Reel 02', vi: 'Cuộn 02' },
    title: {
      en: 'Alleyway Silhouette · 14 oz Canvas & Denim',
      vi: 'Ngõ Nhỏ Chạng Vạng · Canvas 14 oz & Denim',
    },
    location: { en: 'Hoan Kiem Alley, Hanoi · 19:15', vi: 'Ngõ Hoàn Kiếm, Hà Nội · 19:15' },
    stockNote: {
      en: '16mm Handheld · Sodium Streetlight',
      vi: 'Phim 16mm Cầm Tay · Đèn Đường Vàng',
    },
    caption: {
      en: 'Cropped Japanese duck canvas blouson layered over wide 15 oz double-knee carpenter denim.',
      vi: 'Áo khoác canvas 14 oz dáng lửng phối cùng quần denim 15 oz ống rộng gối kép.',
    },
    image: '/src/assets/images/hanoi_film_loop_02_1796485533831.jpg',
    imageAlt:
      'Handheld 16mm street lookbook frame in a Hanoi concrete alley showing cropped washed-slate canvas work jacket and baggy black carpenter denim',
    linkedPieceId: 'mended-seam-work-jacket',
  },
  {
    id: 'reel-suture-macro',
    index: { en: 'Reel 03', vi: 'Cuộn 03' },
    title: {
      en: 'Tactile Proof · Red-Stitch Hardware',
      vi: 'Cận Chất Vải · Đường Chỉ Khâu Đỏ',
    },
    location: { en: 'Hanoi Sample Room · Raking Light', vi: 'Phòng Mẫu Hà Nội · Ánh Nghiêng' },
    stockNote: {
      en: '16mm Macro · 1:1 Fiber Study',
      vi: 'Macro 16mm · Soi Sợi Tỉ Lệ 1:1',
    },
    caption: {
      en: 'Exposed arterial crimson overlock and hand-tacked bar-tack sutures engineered to outlast the fabric.',
      vi: 'Đường vắt sổ nổi và mũi bọ chỉ đỏ thẫm gia cố thủ công, bền bỉ theo từng năm tháng mặc.',
    },
    image: '/src/assets/images/macro_weave_suture_1796485535157.jpg',
    imageAlt:
      'Extreme macro view of 520 GSM black French terry loopback knit crossed by thick arterial crimson suture overlock and bar-tack stitching',
    linkedPieceId: 'tied-heart-crewneck',
  },
];

// Vietnamese standard streetwear sizing (cm) tailored for local boxy/oversized fit
const VN_HEAVY_FLEECE_MEASUREMENTS: SizeMeasurement[] = [
  { size: 'S', vnHeightWeight: '1m55–1m65 · 48–57 kg', chestCm: '57', lengthCm: '66', shoulderCm: '52', sleeveCm: '57' },
  { size: 'M', vnHeightWeight: '1m65–1m73 · 58–68 kg', chestCm: '60', lengthCm: '69', shoulderCm: '55', sleeveCm: '59' },
  { size: 'L', vnHeightWeight: '1m73–1m80 · 69–78 kg', chestCm: '63', lengthCm: '72', shoulderCm: '58', sleeveCm: '61' },
  { size: 'XL', vnHeightWeight: '1m80–1m88 · 79–90 kg', chestCm: '66', lengthCm: '74', shoulderCm: '60', sleeveCm: '63' },
];

const VN_BOXY_TEE_MEASUREMENTS: SizeMeasurement[] = [
  { size: 'S', vnHeightWeight: '1m55–1m65 · 48–57 kg', chestCm: '55', lengthCm: '66', shoulderCm: '50', sleeveCm: '21' },
  { size: 'M', vnHeightWeight: '1m65–1m73 · 58–68 kg', chestCm: '58', lengthCm: '69', shoulderCm: '53', sleeveCm: '22' },
  { size: 'L', vnHeightWeight: '1m73–1m80 · 69–78 kg', chestCm: '61', lengthCm: '72', shoulderCm: '56', sleeveCm: '23' },
  { size: 'XL', vnHeightWeight: '1m80–1m88 · 79–90 kg', chestCm: '64', lengthCm: '74', shoulderCm: '59', sleeveCm: '24' },
];

const VN_CROPPED_JACKET_MEASUREMENTS: SizeMeasurement[] = [
  { size: 'S', vnHeightWeight: '1m58–1m66 · 50–58 kg', chestCm: '56', lengthCm: '60', shoulderCm: '48', sleeveCm: '58' },
  { size: 'M', vnHeightWeight: '1m66–1m74 · 59–69 kg', chestCm: '59', lengthCm: '63', shoulderCm: '51', sleeveCm: '60' },
  { size: 'L', vnHeightWeight: '1m74–1m81 · 70–80 kg', chestCm: '62', lengthCm: '66', shoulderCm: '54', sleeveCm: '62' },
  { size: 'XL', vnHeightWeight: '1m81–1m88 · 81–90 kg', chestCm: '65', lengthCm: '68', shoulderCm: '56', sleeveCm: '64' },
];

const VN_WIDE_DENIM_MEASUREMENTS: SizeMeasurement[] = [
  { size: 'S', vnHeightWeight: '1m58–1m67 · 50–58 kg', chestCm: '72 (Eo)', lengthCm: '100', shoulderCm: '31 (Đũng)', sleeveCm: '24 (Ống)' },
  { size: 'M', vnHeightWeight: '1m67–1m75 · 59–69 kg', chestCm: '76 (Eo)', lengthCm: '103', shoulderCm: '32 (Đũng)', sleeveCm: '25 (Ống)' },
  { size: 'L', vnHeightWeight: '1m75–1m82 · 70–80 kg', chestCm: '80 (Eo)', lengthCm: '106', shoulderCm: '33 (Đũng)', sleeveCm: '26 (Ống)' },
  { size: 'XL', vnHeightWeight: '1m82–1m88 · 81–90 kg', chestCm: '84 (Eo)', lengthCm: '109', shoulderCm: '34 (Đũng)', sleeveCm: '27 (Ống)' },
];

const VN_TOP_PROFILES: FitProfile[] = [
  {
    id: 'vn-s',
    label: '1m62 · 54 kg',
    heightDisplay: '1m62',
    weightKg: 54,
    recommendedSize: 'S',
    drapeNote: {
      en: 'Boxy Vietnamese standard drape sitting cleanly at upper hip with dropped shoulder structure and zero sleeve bunching.',
      vi: 'Phom boxy chuẩn dáng người Việt, gấu áo chạm ngang hông gọn gàng, vai trễ đứng dáng mà không bị dài tay.',
    },
  },
  {
    id: 'vn-m',
    label: '1m71 · 64 kg',
    heightDisplay: '1m71',
    weightKg: 64,
    recommendedSize: 'M',
    drapeNote: {
      en: 'Signature relaxed boxy room across the chest while keeping clean cropped proportions over wide denim.',
      vi: 'Độ rộng ngực thoải mái đúng chất streetwear phom hộp, tỉ lệ thân áo vừa vặn khi phối quần ống rộng.',
    },
  },
  {
    id: 'vn-l',
    label: '1m78 · 74 kg',
    heightDisplay: '1m78',
    weightKg: 74,
    recommendedSize: 'L',
    drapeNote: {
      en: 'Structured heavyweight silhouette with generous shoulder breadth and balanced hip length.',
      vi: 'Phom áo dày dặn đứng vai, rộng rãi phần ngực và chiều dài cân đối cho chiều cao từ 1m75 trở lên.',
    },
  },
];

const VN_DENIM_PROFILES: FitProfile[] = [
  {
    id: 'vn-denim-s',
    label: '1m62 · 54 kg',
    heightDisplay: '1m62',
    weightKg: 54,
    recommendedSize: 'S',
    drapeNote: {
      en: '100 cm Vietnam-standard outseam breaks once cleanly over sneakers without dragging on wet pavement.',
      vi: 'Chiều dài quần 100 cm chuẩn vóc dáng Việt, gấu phủ nhẹ mũi giày mà không bị quết đất.',
    },
  },
  {
    id: 'vn-denim-m',
    label: '1m71 · 64 kg',
    heightDisplay: '1m71',
    weightKg: 64,
    recommendedSize: 'M',
    drapeNote: {
      en: 'Mid-high waist at 76 cm with wide 25 cm leg opening and articulated knee darts holding shape.',
      vi: 'Cạp cao vừa vặn eo 76 cm, ống rộng 25 cm kết hợp chiết ly gối tạo độ phồng đứng ống tự nhiên.',
    },
  },
  {
    id: 'vn-denim-l',
    label: '1m78 · 74 kg',
    heightDisplay: '1m78',
    weightKg: 74,
    recommendedSize: 'L',
    drapeNote: {
      en: 'Full architectural straight-wide fall from 80 cm waist down to 26 cm hem opening.',
      vi: 'Phom ống suông rộng khỏe khoắn từ cạp 80 cm xuống ống 26 cm, tôn dáng giày boots hoặc sneaker đế dày.',
    },
  },
];

export const DROP_PIECES: DropPiece[] = [
  {
    id: 'suture-heavy-hoodie',
    editionNumber: '01 / 50',
    editionTotal: 50,
    remainingCount: 11,
    sku: 'IM-D01-01',
    name: 'Suture Heavy Hoodie',
    lookTitle: { en: 'Outfit 01 · Old Quarter Dusk', vi: 'Phối đồ 01 · Chiều Phố Cổ' },
    priceVnd: 2250000,
    colorway: { en: 'Pigment Washed Onyx', vi: 'Đen Than Wash Pigment' },
    fabricBadge: { en: '520 GSM Loopback French Terry', vi: 'Nỉ Chân Cua 520 GSM' },
    image: '/src/assets/images/product_suture_hoodie_1796483486920.jpg',
    imageAlt:
      'immermensch Suture Heavy Hoodie in Pigment Washed Onyx showing exposed crimson overlock seams and anatomical heart embroidery',
    macroImage: '/src/assets/images/macro_weave_suture_1796485535157.jpg',
    macroCaption: {
      en: '1:1 macro of 520 GSM diagonal cotton loopback crossed by 5-thread arterial crimson overlock and hand-locked bar-tack suture.',
      vi: 'Cận cảnh tỉ lệ 1:1 mặt nỉ chân cua 520 GSM kết hợp đường vắt sổ 5 chỉ đỏ nổi và mũi bọ khâu tay gia cố.',
    },
    fitReelImage: '/src/assets/images/hanoi_film_loop_01_1796485532071.jpg',
    fitReelLocation: {
      en: 'Shot handheld on Hang Buom, Hanoi · Model 1m71 / 64 kg wearing Size M',
      vi: 'Quay thực tế tại Hàng Buồm, Hà Nội · Mẫu 1m71 / 64 kg mặc Size M',
    },
    pairedPieceId: 'cord-tied-wide-denim',
    pairedRole: { en: 'Paired Bottom', vi: 'Quần phối đồng bộ' },
    storyNote: {
      en: 'Built like armor you soften into. Cut from dry-hand 520 GSM loopback French terry sized to Vietnamese boxy proportions, joined along the hood and dropped shoulders with exposed crimson overlock seams and an 18,000-stitch scarred heart.',
      vi: 'Dày dặn như một lớp giáp nhưng mềm dần theo người mặc. Cắt trên nền nỉ chân cua 520 GSM chuẩn phom boxy người Việt, nối vai và mũ bằng đường vắt sổ chỉ đỏ nổi cùng hình thêu trái tim 18.000 mũi trước ngực.',
    },
    tactileSpecs: {
      fabricWeight: {
        en: '520 GSM (15.3 oz) 100% Organic Cotton Loopback',
        vi: '520 GSM (15.3 oz) Cotton Chân Cua 100% tự nhiên',
      },
      yarnAndMill: {
        en: 'Open-end combed 3-end yarn · Enzyme pigment stone wash',
        vi: 'Sợi 3 lõi dệt chặt · Giặt mài pigment tạo bề mặt lì cổ điển',
      },
      wovenLabel: {
        en: 'Custom high-density damask neck label + serialized inner edition patch',
        vi: 'Nhãn cổ dệt mật độ cao riêng + tem đánh số phiên bản may trong áo',
      },
      redStitchDetail: {
        en: 'Exterior 5-thread crimson overlock + 6 hand-tacked stress bar-tacks',
        vi: 'Vắt sổ nổi 5 chỉ đỏ bên ngoài + 6 mũi bọ đỏ gia cố điểm chịu lực',
      },
      hardwareSpec: {
        en: 'Double-layered self-standing hood, zero metal aglets, dense 620 GSM rib',
        vi: 'Mũ 2 lớp tự đứng phom, dây rút không đầu kim loại, bo gấu dày 620 GSM',
      },
    },
    sizes: ['S', 'M', 'L', 'XL'],
    sizeGuide: VN_HEAVY_FLEECE_MEASUREMENTS,
    fitProfiles: VN_TOP_PROFILES,
  },
  {
    id: 'mended-seam-work-jacket',
    editionNumber: '02 / 50',
    editionTotal: 50,
    remainingCount: 7,
    sku: 'IM-D01-02',
    name: 'Mended Seam Work Jacket',
    lookTitle: { en: 'Outfit 02 · Twilight Alley Architecture', vi: 'Phối đồ 02 · Kiến Trúc Ngõ Nhỏ' },
    priceVnd: 2850000,
    colorway: { en: 'Weathered Slate Canvas', vi: 'Canvas Xám Đá Mài' },
    fabricBadge: { en: '14 oz Heavy Japanese Duck Canvas', vi: 'Canvas Dày 14 oz Dệt Nhật' },
    image: '/src/assets/images/product_mend_jacket_1796483490043.jpg',
    imageAlt:
      'immermensch Mended Seam Work Jacket in 14oz Weathered Slate heavy canvas with oxidized snaps and oxblood bar-tack sutures',
    macroImage: '/src/assets/images/macro_canvas_hardware_1796485534488.jpg',
    macroCaption: {
      en: '1:1 macro of 14 oz weathered-slate duck canvas weave, matte oxidized heavy-duty snap rivet, and triple crimson waxed-cord reinforcement stitches.',
      vi: 'Cận cảnh vải canvas 14 oz xám đá, khuy bấm kim loại đánh xước mờ và 3 đường chỉ sáp đỏ gia cố góc túi.',
    },
    fitReelImage: '/src/assets/images/hanoi_film_loop_02_1796485533831.jpg',
    fitReelLocation: {
      en: 'Shot handheld in Hoan Kiem Alley, Hanoi · Model 1m62 / 54 kg wearing Size S',
      vi: 'Quay thực tế tại ngõ Hoàn Kiếm, Hà Nội · Mẫu 1m62 / 54 kg mặc Size S',
    },
    pairedPieceId: 'cord-tied-wide-denim',
    pairedRole: { en: 'Paired Bottom', vi: 'Quần phối đồng bộ' },
    storyNote: {
      en: 'A cropped, architectural work jacket tailored in 14 oz duck canvas washed until the seam ridges softly fade. Every pocket corner, cuff vent, and placket stress zone is locked with thick crimson waxed-linen bar-tacks.',
      vi: 'Áo khoác dáng lửng chuẩn tỉ lệ người Việt may từ canvas 14 oz giặt mài lộ gân vải tự nhiên. Mọi góc túi, cửa tay và nẹp khuy đều được chốt chặn bằng mũi chỉ sáp đỏ thẫm thủ công.',
    },
    tactileSpecs: {
      fabricWeight: {
        en: '14 oz (475 GSM) Heavy Japanese Duck Canvas',
        vi: '14 oz (475 GSM) Vải Canvas Dệt Thoi Dày',
      },
      yarnAndMill: {
        en: '2-ply twisted cotton warp & weft · Heavy stone-enzyme wash',
        vi: 'Sợi cotton xe đôi dọc ngang · Giặt đá enzyme mềm phom đứng dáng',
      },
      wovenLabel: {
        en: 'Brushed herringbone cotton neck tape + hidden interior heart pocket seal',
        vi: 'Viền cổ xương cá cotton + túi bí mật bên trong thêu dấu trái tim',
      },
      redStitchDetail: {
        en: '14 hand-placed arterial crimson bar-tack sutures across stress points',
        vi: '14 mũi bọ chỉ đỏ khâu thủ công tại toàn bộ vị trí chịu lực',
      },
      hardwareSpec: {
        en: 'Custom oxidized matte gunmetal heavy-duty brass snap buttons',
        vi: 'Khuy bấm đồng đúc phủ màu nòng súng đánh xước mờ độc quyền',
      },
    },
    sizes: ['S', 'M', 'L', 'XL'],
    sizeGuide: VN_CROPPED_JACKET_MEASUREMENTS,
    fitProfiles: VN_TOP_PROFILES,
  },
  {
    id: 'tied-heart-crewneck',
    editionNumber: '03 / 50',
    editionTotal: 50,
    remainingCount: 9,
    sku: 'IM-D01-03',
    name: 'Tied Heart Crewneck',
    lookTitle: { en: 'Outfit 03 · Center-Chest Suture Study', vi: 'Phối đồ 03 · Khâu Tim Giữa Ngực' },
    priceVnd: 2100000,
    colorway: { en: 'Ash Charcoal Dye', vi: 'Xám Tro Nhuộm Nguyên Chiếc' },
    fabricBadge: { en: '490 GSM Garment-Dyed French Terry', vi: 'Nỉ 490 GSM Nhuộm Nguyên Chiếc' },
    image: '/src/assets/images/product_heart_crewneck_1796483491269.jpg',
    imageAlt:
      'immermensch Tied Heart Crewneck in Ash Charcoal with large center-chest anatomical heart stitched diagonally with crimson cord',
    macroImage: '/src/assets/images/macro_weave_suture_1796485535157.jpg',
    macroCaption: {
      en: 'Dense 490 GSM French terry weave paired with hand-drawn crimson waxed suture stitches pulling the heart scar shut.',
      vi: 'Bề mặt nỉ 490 GSM dệt chặt kết hợp dây sáp đỏ khâu luồn tay kéo khít vết sẹo trên hình thêu trái tim.',
    },
    fitReelImage: '/src/assets/images/hero_immermensch_campaign_1796483487424.jpg',
    fitReelLocation: {
      en: 'Concrete Courtyard Study · Model 1m71 / 64 kg wearing Size M',
      vi: 'Khung hình sân bê tông · Mẫu 1m71 / 64 kg mặc Size M',
    },
    pairedPieceId: 'always-human-boxy-tee',
    pairedRole: { en: 'Paired Base Layer', vi: 'Áo thun lót trong' },
    storyNote: {
      en: 'The emotional anchor of Drop 01. Garment-dyed ash-charcoal French terry with hand-abraded collar and cuff ribs. At center chest sits the full-scale anatomical heart in tonal graphite thread, laced across its scar with real crimson waxed cord.',
      vi: 'Tâm điểm cảm xúc của Drop 01. Áo nỉ nhuộm nguyên chiếc màu xám tro với phần bo cổ và tay mài nhẹ thủ công. Chính giữa ngực là trái tim giải phẫu thêu chìm tông than, luồn dây sáp đỏ thẫm thắt ngang vết sẹo.',
    },
    tactileSpecs: {
      fabricWeight: {
        en: '490 GSM (14.4 oz) Unbrushed Heavy French Terry',
        vi: '490 GSM (14.4 oz) Nỉ Chân Cua Không Cào Bông',
      },
      yarnAndMill: {
        en: 'Ring-spun heavyweight cotton · Small-vat reactive charcoal dye',
        vi: 'Sợi cotton chải kỹ · Nhuộm thùng nhỏ tạo chiều sâu màu xám tro',
      },
      wovenLabel: {
        en: 'Double-stitched archival neck label with crimson corner bar-tacks',
        vi: 'Nhãn cổ may hai đường kết hợp chốt chỉ đỏ hai góc',
      },
      redStitchDetail: {
        en: 'Real hand-threaded waxed crimson linen suture lacing over chest emblem',
        vi: 'Dây sáp đỏ thẫm khâu luồn thủ công nổi trên bề mặt hình thêu ngực',
      },
      hardwareSpec: {
        en: 'Hand-distressed 620 GSM 2x2 rib collar, cuffs, and waistband',
        vi: 'Bo cổ, tay và gấu 620 GSM dệt gân 2x2 xử lý mài viền thủ công',
      },
    },
    sizes: ['S', 'M', 'L', 'XL'],
    sizeGuide: VN_HEAVY_FLEECE_MEASUREMENTS,
    fitProfiles: VN_TOP_PROFILES,
  },
  {
    id: 'cord-tied-wide-denim',
    editionNumber: '04 / 50',
    editionTotal: 50,
    remainingCount: 14,
    sku: 'IM-D01-04',
    name: 'Cord-Tied Wide Denim',
    lookTitle: { en: 'Outfit 04 · Foundation Trouser', vi: 'Phối đồ 04 · Quần Denim Nền Tảng' },
    priceVnd: 2450000,
    colorway: { en: 'Carbon Sulfur Wash', vi: 'Đen Carbon Giặt Mài' },
    fabricBadge: { en: '15 oz Japanese Selvedge Denim', vi: 'Denim Biên Đỏ 15 oz' },
    image: '/src/assets/images/product_scar_trouser_1796483491296.jpg',
    imageAlt:
      'immermensch Cord-Tied Wide Denim in 15oz Carbon Wash featuring articulated double-knee paneling and crimson pocket tacks',
    macroImage: '/src/assets/images/macro_canvas_hardware_1796485534488.jpg',
    macroCaption: {
      en: 'Heavy-gauge double-felled denim junction locked with oxidized hardware and crimson hand-tied bar-tack sutures.',
      vi: 'Đường may cuốn đôi trên nền denim 15 oz kết hợp khuy kim loại mờ và mũi bọ chỉ đỏ góc túi.',
    },
    fitReelImage: '/src/assets/images/hanoi_film_loop_02_1796485533831.jpg',
    fitReelLocation: {
      en: 'Shot handheld in Hoan Kiem Alley, Hanoi · Paired with Mended Seam Jacket',
      vi: 'Quay thực tế tại ngõ Hoàn Kiếm, Hà Nội · Phối cùng áo khoác Mended Seam',
    },
    pairedPieceId: 'suture-heavy-hoodie',
    pairedRole: { en: 'Paired Top Layer', vi: 'Áo phối đồng bộ' },
    storyNote: {
      en: 'Engineered to ground every boxy top in Drop 01. Cut to Vietnamese outseam lengths from 15 oz black sulfur-dyed selvedge denim with double-knee panels, articulated side darts, and crimson thread tacks locking every pocket corner.',
      vi: 'Được thiết kế làm điểm tựa cho mọi phom áo boxy trong Drop 01. Chiều dài ống cân chỉnh chuẩn vóc dáng Việt trên nền denim 15 oz đen nhuộm lưu huỳnh, đắp gối kép chiết ly cùng mũi chỉ đỏ khóa chặt các góc túi.',
    },
    tactileSpecs: {
      fabricWeight: {
        en: '15 oz (510 GSM) Black-on-Black Japanese Selvedge Denim',
        vi: '15 oz (510 GSM) Denim Biên Đỏ Đen Dày',
      },
      yarnAndMill: {
        en: 'Rope-dyed sulfur black warp · Hand-sanded carbon wash',
        vi: 'Nhuộm lưu huỳnh đen lõi sợi · Mài wash thủ công tạo độ loang than',
      },
      wovenLabel: {
        en: 'Debossed matte black leather waist patch + serialized inner pocket print',
        vi: 'Tag da đen mờ dập chìm sau cạp + in số thứ tự trên vải lót túi',
      },
      redStitchDetail: {
        en: 'Crimson reinforced bar-tacks on double-knee corners & coin pocket',
        vi: 'Mũi bọ chỉ đỏ gia cố bốn góc miếng đắp gối kép và túi đồng xu',
      },
      hardwareSpec: {
        en: 'Custom matte steel tack button fly + heavy 10 oz twill pocket bags',
        vi: 'Hàng khuy thép mờ dập nổi + lót túi vải chéo dày 10 oz bền bỉ',
      },
    },
    sizes: ['S', 'M', 'L', 'XL'],
    sizeGuide: VN_WIDE_DENIM_MEASUREMENTS,
    fitProfiles: VN_DENIM_PROFILES,
  },
  {
    id: 'always-human-boxy-tee',
    editionNumber: '05 / 50',
    editionTotal: 50,
    remainingCount: 18,
    sku: 'IM-D01-05',
    name: 'Always Human Boxy Tee',
    lookTitle: { en: 'Outfit 05 · Base Artifact Layer', vi: 'Phối đồ 05 · Áo Thun Dày Nền Tảng' },
    priceVnd: 1980000,
    colorway: { en: 'Chalk Bone Wash', vi: 'Trắng Ngà Wash Cổ Điển' },
    fabricBadge: { en: '340 GSM Heavy Dry-Hand Jersey', vi: 'Cotton Dày 340 GSM Đứng Phom' },
    image: '/src/assets/images/product_marrow_tee_1796483489049.jpg',
    imageAlt:
      'immermensch Always Human Boxy Tee in Chalk Bone displaying fine-line charcoal anatomical heart print tied with crimson thread bow',
    macroImage: '/src/assets/images/macro_weave_suture_1796485535157.jpg',
    macroCaption: {
      en: 'Dense 340 GSM open-end dry-hand jersey holding crisp water-based ink penetration and hand-knotted crimson suture cord.',
      vi: 'Vải cotton 340 GSM mặt khô đứng phom thấm mực in gốc nước sắc nét cùng nút thắt chỉ đỏ khâu tay thật.',
    },
    fitReelImage: '/src/assets/images/hanoi_film_loop_01_1796485532071.jpg',
    fitReelLocation: {
      en: 'Worn layered beneath Drop 01 outerwear · Vietnamese boxy drop-shoulder cut',
      vi: 'Mặc độc lập hoặc layer trong áo khoác Drop 01 · Phom boxy chuẩn Việt Nam',
    },
    pairedPieceId: 'mended-seam-work-jacket',
    pairedRole: { en: 'Paired Outer Layer', vi: 'Áo khoác phối ngoài' },
    storyNote: {
      en: 'Not a blank tee. Knitted at 340 GSM in Vietnamese boxy dimensions for an opaque, structured drape that refuses to cling. Front chest carries the fine-line anatomical heart engraving bound with a physical hand-knotted crimson thread tied across the scar.',
      vi: 'Không phải áo phôi mỏng. Dệt riêng ở định lượng 340 GSM theo thông số boxy người Việt giúp áo dày, không lộ, giữ dáng vuông vức cả ngày. Ngực áo in nét khắc trái tim giải phẫu kèm dây chỉ đỏ thắt nơ khâu tay thật ngang vết sẹo.',
    },
    tactileSpecs: {
      fabricWeight: {
        en: '340 GSM (10 oz) Open-End Dry-Hand Organic Jersey',
        vi: '340 GSM (10 oz) Cotton Sợi Thô Mặt Khô Dày',
      },
      yarnAndMill: {
        en: '14-singles coarse organic cotton · Enzyme vintage chalk wash',
        vi: 'Sợi cotton đơn 14S bề mặt lì · Giặt enzyme tạo sắc trắng ngà tự nhiên',
      },
      wovenLabel: {
        en: 'Serialized woven immermensch hem tab + internal story print',
        vi: 'Tem dệt đánh số ở gấu áo + in câu chuyện thương hiệu mặt trong lưng',
      },
      redStitchDetail: {
        en: 'Hand-sewn crimson suture stitches + physical tied knot over chest print',
        vi: 'Khâu tay mũi chỉ đỏ thật kết hợp nút thắt nơ nổi ngay trên vết sẹo ngực',
      },
      hardwareSpec: {
        en: 'High-tension 3.0 cm double-needle bound collar rib',
        vi: 'Bo cổ dày 3.0 cm may hai kim chống bai nhão trọn đời',
      },
    },
    sizes: ['S', 'M', 'L', 'XL'],
    sizeGuide: VN_BOXY_TEE_MEASUREMENTS,
    fitProfiles: VN_TOP_PROFILES,
  },
];

export function formatVnd(amount: number): string {
  return `${amount.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.')} ₫`;
}

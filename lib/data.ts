export const SITE = "https://binaryoptics.in";
export const WHATSAPP_NUMBER = "916207791140";
export const WHATSAPP_DISPLAY = "+91 62077 91140";
export const waLink = (text: string) => `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
export const rupee = (n: number) => "₹" + n.toLocaleString("en-IN");
export const IMG = {
  blackSun: "/img/black-sun.webp", brownSun: "/img/brown-sun.webp", catEye: "/img/cat-eye.webp", blackRound: "/img/black-round.webp",
  navyRound: "/img/navy-round.webp", blackSquare: "/img/black-square.webp", greySquare: "/img/grey-square.webp",
  greyRound: "/img/grey-round.webp", royalBlue: "/img/royal-blue.webp", wayfarer: "/img/wayfarer.webp", blackFullrim: "/img/black-fullrim.webp", yellowSquare: "/img/yellow-square.webp",
  mBlueWall: "/img/m-bluewall.webp", mRedSun: "/img/m-redsun.webp", mRimless: "/img/m-rimless.webp", mYellow: "/img/m-yellow.webp", mRacer: "/img/m-racer.webp", mWhite: "/img/m-white.webp", mAmber: "/img/m-amber.webp", mGreenJacket: "/img/m-greenjacket.webp", mBeanie: "/img/m-beanie.webp", mBrown: "/img/m-brown.webp", mSizzle: "/img/m-sizzle.webp", mRed: "/img/m-red.webp", mTurq: "/img/m-turq.webp", mCat: "/img/m-cat.webp", mSelfie: "/img/m-selfie.webp", mAviatorF: "/img/m-aviator-f.webp",
};
export type Product = { id: string; name: string; type: "Sunglasses" | "Eyeglasses"; shape: string; img: string; price?: number; mrp?: number };
export const PRODUCTS: Product[] = [
  { id: "black-sun", name: "Glossy Black Oversized Square Sunglasses", type: "Sunglasses", shape: "Square", img: IMG.blackSun, price: 599, mrp: 1299 },
  { id: "cat-eye", name: "Transparent Ocean Blue Cat-Eye Sunglasses", type: "Sunglasses", shape: "Cat-eye", img: IMG.catEye, price: 549, mrp: 1299 },
  { id: "brown-sun", name: "Brown Gradient Square Sunglasses", type: "Sunglasses", shape: "Square", img: IMG.brownSun },
  { id: "black-round", name: "Black Round Metal Eyeglasses", type: "Eyeglasses", shape: "Round", img: IMG.blackRound, price: 549, mrp: 999 },
  { id: "navy-round", name: "Transparent Deep Navy Blue Round Eyeglasses", type: "Eyeglasses", shape: "Round", img: IMG.navyRound, price: 499, mrp: 999 },
  { id: "black-square", name: "Black Square Eyeglasses", type: "Eyeglasses", shape: "Square", img: IMG.blackSquare, price: 849, mrp: 1499 },
  { id: "grey-square", name: "Translucent Grey Square Eyeglasses", type: "Eyeglasses", shape: "Square", img: IMG.greySquare, price: 849, mrp: 1499 },
  { id: "grey-round", name: "Transparent Light Grey Round Eyeglasses", type: "Eyeglasses", shape: "Round", img: IMG.greyRound, price: 349, mrp: 799 },
  { id: "royal-blue", name: "Transparent Royal Blue Bold Square Eyeglasses", type: "Eyeglasses", shape: "Square", img: IMG.royalBlue, price: 649, mrp: 1399 },
  { id: "wayfarer", name: "Dark Brown Wayfarer Eyeglasses", type: "Eyeglasses", shape: "Square", img: IMG.wayfarer, price: 849, mrp: 1499 },
  { id: "black-fullrim", name: "Black Square Full-Rim Eyeglasses", type: "Eyeglasses", shape: "Square", img: IMG.blackFullrim, price: 849, mrp: 1599 },
  { id: "yellow-square", name: "Matte Transparent Yellow Square Full-Rim Eyeglasses", type: "Eyeglasses", shape: "Square", img: IMG.yellowSquare, price: 849, mrp: 1599 },
];
export const byId = (id: string) => PRODUCTS.find((p) => p.id === id)!;

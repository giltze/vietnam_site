// תמונות אמיתיות של המלונות (Wikimedia Commons, נבדקו ידנית). מלון שלא מופיע כאן מקבל תמונת נוף של היעד.
// להוספת תמונה למלון: שדה img במלון ב-data.js
const HOTEL_IMG = {
 "hanoi|Sofitel Legend Metropole Hanoi": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/01/Sofitel_Legend_Metropole_Hotel%2C_Hanoi%2C_1901_%283%29_%2826721073449%29.jpg/960px-Sofitel_Legend_Metropole_Hotel%2C_Hanoi%2C_1901_%283%29_%2826721073449%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 },
 "hanoi|Capella Hanoi": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/26/Capella_Hanoi_-_2022-09-02_02.jpg/960px-Capella_Hanoi_-_2022-09-02_02.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 },
 "halong|Paradise Elegance Cruise Ha Long": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/ca/Paradise_Elegance.jpg/960px-Paradise_Elegance.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 },
 "halong|Flamingo Cat Ba Resort": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d4/Swimming_Pool_at_Flamingo_Cat_Ba_Resort.jpg/960px-Swimming_Pool_at_Flamingo_Cat_Ba_Resort.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 },
 "hue|Pilgrimage Village Boutique Resort": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0b/Pilgrimage_Village_Boutique_Resort_Spa_%2865352593%29.jpeg/960px-Pilgrimage_Village_Boutique_Resort_Spa_%2865352593%29.jpeg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 },
 "hue|Silk Path Grand Hue Hotel": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d5/Silk_Path_Grand_Hotel_and_Spa_Hu%E1%BA%BF.jpg/960px-Silk_Path_Grand_Hotel_and_Spa_Hu%E1%BA%BF.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 },
 "danang|InterContinental Danang Sun Peninsula Resort": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a2/InterContinental-Danang-Sun-Peninsula-Resort-2026-05-03-1.jpg/960px-InterContinental-Danang-Sun-Peninsula-Resort-2026-05-03-1.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 },
 "danang|Hyatt Regency Danang Resort and Spa": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/64/Hyatt_Regency_Danang%2C_Beach_View%2C_March_2014.jpg/960px-Hyatt_Regency_Danang%2C_Beach_View%2C_March_2014.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 },
 "danang|Novotel Danang Premier Han River": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4a/Novotel_Danang_Premier_Han_River_Night_View.jpg/960px-Novotel_Danang_Premier_Han_River_Night_View.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 },
 "nhatrang|InterContinental Nha Trang": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/21/InterContinental_Nha_Trang.jpg/960px-InterContinental_Nha_Trang.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 },
 "dalat|Dalat Palace Heritage Hotel": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/75/Khach_san_Dalat_Palace_-_Huy_Phuong_2.jpg/960px-Khach_san_Dalat_Palace_-_Huy_Phuong_2.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 },
 "dalat|Ana Mandara Villas Dalat": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/06/Ana_Mandara_Villa_Dalat_Resort_00.jpg/960px-Ana_Mandara_Villa_Dalat_Resort_00.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 },
 "dalat|Hang Nga Guesthouse (Crazy House)": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/96/Hang_Nga_guesthouse_2.jpg/960px-Hang_Nga_guesthouse_2.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 },
 "saigon|Park Hyatt Saigon": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/24/Park_Hyatt_Saigon_%285326954635%29.jpg/960px-Park_Hyatt_Saigon_%285326954635%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 },
 "saigon|Hotel Majestic Saigon": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/91/Hotel_Majestic%2C_Ciudad_Ho_Chi_Minh%2C_Vietnam%2C_2013-08-14%2C_DD_01.JPG/960px-Hotel_Majestic%2C_Ciudad_Ho_Chi_Minh%2C_Vietnam%2C_2013-08-14%2C_DD_01.JPG?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 },
 "mekong|Victoria Can Tho Resort": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2b/Victoria_Can_Tho_Resort_%2814045%29.jpg/960px-Victoria_Can_Tho_Resort_%2814045%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 },
 "phuquoc|JW Marriott Phu Quoc Emerald Bay": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/96/JW_Marriott_Shell_Pool_Phu_Quoc.jpg/960px-JW_Marriott_Shell_Pool_Phu_Quoc.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
 }
};

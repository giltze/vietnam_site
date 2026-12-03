// נוצר ע"י tools/build-food-images.mjs ונבדק ידנית — מסעדה בלי רשומה מקבלת תמונת נוף של היעד. להחלפה: שדה img במסעדה ב-data.js
const FOOD_IMG = {
 "hanoi|Bún Chả Hương Liên": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6d/President_Barack_Obama_with_Anthony_Bourdain_at_B%C3%BAn_cha_Huong_Lien_Restaurant_in_Hanoi%2C_Vietnam.jpg/960px-President_Barack_Obama_with_Anthony_Bourdain_at_B%C3%BAn_cha_Huong_Lien_Restaurant_in_Hanoi%2C_Vietnam.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "own": true,
  "file": "File:President Barack Obama with Anthony Bourdain at Bún cha Huong Lien Restaurant in Hanoi, Vietnam.jpg"
 },
 "hanoi|Phở Gia Truyền Bát Đàn": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/52/Bowl_of_Meatball_pho.jpg/960px-Bowl_of_Meatball_pho.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "dish": true,
  "file": "File:Bowl_of_Meatball_pho.jpg"
 },
 "hanoi|Chả Cá Thăng Long": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8a/Ch%E1%BA%A3_c%C3%A1_L%C3%A3_V%E1%BB%8Dng_H%C3%A0_N%E1%BB%99i.jpg/960px-Ch%E1%BA%A3_c%C3%A1_L%C3%A3_V%E1%BB%8Dng_H%C3%A0_N%E1%BB%99i.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "dish": true,
  "file": "File:Chả_cá_Lã_Vọng_Hà_Nội.jpg"
 },
 "hanoi|Café Giảng": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/22/C%C3%A0_ph%C3%AA_tr%E1%BB%A9ng.jpg/960px-C%C3%A0_ph%C3%AA_tr%E1%BB%A9ng.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "dish": true,
  "file": "File:Cà_phê_trứng.jpg"
 },
 "hanoi|Bánh Mì 25": {
  "src": "https://upload.wikimedia.org/wikipedia/commons/0/0c/B%C3%A1nh_m%C3%AC_th%E1%BB%8Bt_n%C6%B0%E1%BB%9Bng.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
  "dish": true,
  "file": "File:Bánh_mì_thịt_nướng.png"
 },
 "hanoi|Xôi Yến": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/55/X%C3%B4i_s%E1%BA%AFn.jpg/960px-X%C3%B4i_s%E1%BA%AFn.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "dish": true,
  "file": "File:Xôi_sắn.jpg"
 },
 "hanoi|Quán Ăn Ngon": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b2/B%C3%A1nh_cu%E1%BB%91n_Thanh_Tr%C3%AC.jpg/960px-B%C3%A1nh_cu%E1%BB%91n_Thanh_Tr%C3%AC.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "dish": true,
  "file": "File:Bánh_cuốn_Thanh_Trì.jpg"
 },
 "halong|Hồng Hạnh Restaurant Hạ Long": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/83/Ch%E1%BA%A3_m%E1%BB%B1c_H%E1%BA%A1_Long%2C_Qu%E1%BA%A3ng_Ninh%2C_Vi%E1%BB%87t_Nam.jpg/960px-Ch%E1%BA%A3_m%E1%BB%B1c_H%E1%BA%A1_Long%2C_Qu%E1%BA%A3ng_Ninh%2C_Vi%E1%BB%87t_Nam.jpg",
  "dish": true,
  "file": "File:Chả mực Hạ Long.jpg"
 },
 "halong|Cat Ba seafood street": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/54/Seafood_shop_in_Cat_Ba_town%2C_Vietnam%2C_20240130_1704_4488.jpg/960px-Seafood_shop_in_Cat_Ba_town%2C_Vietnam%2C_20240130_1704_4488.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "dish": true,
  "file": "File:Seafood shop in Cat Ba town, Vietnam, 20240130 1704 4488.jpg"
 },
 "ninhbinh|Chookie's Beer Garden Tam Coc": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0a/Bia_hoi.jpg/960px-Bia_hoi.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "dish": true,
  "file": "File:Bia_hoi.jpg"
 },
 "ninhbinh|Family Restaurant Tam Coc": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a7/C%C6%A1m_n%E1%BA%AFm_mu%E1%BB%91i_v%E1%BB%ABng_02.jpg/960px-C%C6%A1m_n%E1%BA%AFm_mu%E1%BB%91i_v%E1%BB%ABng_02.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "dish": true,
  "file": "File:Cơm nắm muối vừng 02.jpg"
 },
 "ninhbinh|Bamboo Restaurant Tam Coc": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8e/Th%E1%BB%8Bt_d%C3%AA_Ninh_B%C3%ACnh.JPG/960px-Th%E1%BB%8Bt_d%C3%AA_Ninh_B%C3%ACnh.JPG?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "dish": true,
  "file": "File:Thịt dê Ninh Bình.JPG"
 },
 "sapa|Little Sapa Restaurant": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1a/Homemade_spring_rolls_%287010969349%29.jpg/960px-Homemade_spring_rolls_%287010969349%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "dish": true,
  "file": "File:Homemade_spring_rolls_(7010969349).jpg"
 },
 "sapa|Good Morning Vietnam Restaurant Sapa": {
  "src": "https://upload.wikimedia.org/wikipedia/commons/6/6b/Cha_gio.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
  "dish": true,
  "file": "File:Cha_gio.jpg"
 },
 "sapa|Moment Romantic Restaurant Sapa": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2a/Hot_pot_%286%29%2C_AA_Yau_Tsim_Mong_2013.jpg/960px-Hot_pot_%286%29%2C_AA_Yau_Tsim_Mong_2013.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "dish": true,
  "file": "File:Hot pot (6), AA Yau Tsim Mong 2013.jpg"
 },
 "hagiang|Thắng cố (local stew)": {
  "src": "https://upload.wikimedia.org/wikipedia/commons/0/08/Th%E1%BA%AFng_c%E1%BB%91_ch%E1%BB%A3_B%E1%BA%AFc_H%C3%A0.jpg",
  "dish": true,
  "file": "File:Thắng cố chợ Bắc Hà.jpg"
 },
 "hagiang|Bánh cuốn trứng Hà Giang": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b2/B%C3%A1nh_cu%E1%BB%91n_Thanh_Tr%C3%AC.jpg/960px-B%C3%A1nh_cu%E1%BB%91n_Thanh_Tr%C3%AC.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "dish": true,
  "file": "File:Bánh cuốn Thanh Trì.jpg"
 },
 "hagiang|Cháo ấu tẩu Hà Giang": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/86/Ch%C3%A1o_g%C3%A0_nh%C3%A0_l%C3%A0m%2C_th%C3%A1ng_5_n%C4%83m_2020_%281%29.jpg/960px-Ch%C3%A1o_g%C3%A0_nh%C3%A0_l%C3%A0m%2C_th%C3%A1ng_5_n%C4%83m_2020_%281%29.jpg",
  "dish": true,
  "file": "File:Cháo gà nhà làm"
 },
 "phongnha|Bamboo Café Phong Nha": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a5/Sinh_t%E1%BB%91_b%C6%A1.jpg/960px-Sinh_t%E1%BB%91_b%C6%A1.jpg",
  "dish": true,
  "file": "File:Sinh tố bơ.jpg"
 },
 "phongnha|The Pub with Cold Beer": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/39/Grilled_chicken_covered_in_chilli%27s.jpg/960px-Grilled_chicken_covered_in_chilli%27s.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "dish": true,
  "file": "File:Grilled chicken covered in chilli's.jpg"
 },
 "phongnha|Phong Nha Coffee Station": {
  "src": "https://upload.wikimedia.org/wikipedia/commons/b/b7/Viet-coffee.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
  "dish": true,
  "file": "File:Viet-coffee.jpg"
 },
 "hue|Bún Bò Huế O Phượng": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ee/B%C3%BAn_b%C3%B2_Hu%E1%BA%BF_minh28397.jpg/960px-B%C3%BAn_b%C3%B2_Hu%E1%BA%BF_minh28397.jpg",
  "dish": true,
  "file": "File:Bún bò Huế minh28397.jpg"
 },
 "hue|Hanh Restaurant Hue": {
  "src": "https://upload.wikimedia.org/wikipedia/commons/d/d3/B%C3%A1nh_b%C3%A8o.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
  "dish": true,
  "file": "File:Bánh_bèo.jpg"
 },
 "hue|Madam Thu Restaurant": {
  "src": "https://upload.wikimedia.org/wikipedia/commons/3/34/Banh_Khoai_%284265580561%29.jpg",
  "dish": true,
  "file": "File:Banh Khoai (4265580561).jpg"
 },
 "hue|Nina's Café Hue": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5c/H%E1%BA%BFn_tr%E1%BB%99n.jpg/960px-H%E1%BA%BFn_tr%E1%BB%99n.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "dish": true,
  "file": "File:Hến_trộn.jpg"
 },
 "danang|Bánh Xèo Bà Dưỡng": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e5/B%C3%A1nh_x%C3%A8o_1.jpg/960px-B%C3%A1nh_x%C3%A8o_1.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "dish": true,
  "file": "File:Bánh xèo 1.jpg"
 },
 "danang|Mì Quảng 1A": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/57/M%C3%AC_Qu%E1%BA%A3ng%2C_Da_Nang%2C_Vietnam.jpg/960px-M%C3%AC_Qu%E1%BA%A3ng%2C_Da_Nang%2C_Vietnam.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "dish": true,
  "file": "File:Mì_Quảng,_Da_Nang,_Vietnam.jpg"
 },
 "danang|Hải Sản Bé Mặn": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c7/Live_seafood_tanks_in_Danang.jpg/960px-Live_seafood_tanks_in_Danang.jpg",
  "dish": true,
  "file": "File:Live seafood tanks in Danang.jpg"
 },
 "danang|Madame Lân": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/17/B%C3%A1nh_tr%C3%A1ng_cu%E1%BB%91n_th%E1%BB%8Bt_heo_%2818521%29.jpg/960px-B%C3%A1nh_tr%C3%A1ng_cu%E1%BB%91n_th%E1%BB%8Bt_heo_%2818521%29.jpg",
  "dish": true,
  "file": "File:Bánh tráng cuốn thịt heo (18521).jpg"
 },
 "danang|Nén Danang": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/46/2023-07-28_Cuisine_of_Hanoi_%E4%B8%80%E8%88%AC%E5%AE%B6%E5%BA%AD%E3%83%99%E3%83%88%E3%83%8A%E3%83%A0%E6%96%99%E7%90%86DSCF0706.jpg/960px-2023-07-28_Cuisine_of_Hanoi_%E4%B8%80%E8%88%AC%E5%AE%B6%E5%BA%AD%E3%83%99%E3%83%88%E3%83%8A%E3%83%A0%E6%96%99%E7%90%86DSCF0706.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "dish": true,
  "file": "File:2023-07-28_Cuisine_of_Hanoi_一般家庭ベトナム料理DSCF0706.jpg"
 },
 "hoian|Bánh Mì Phượng": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0f/B%C3%A1nh_M%C3%AC_Ph%C6%B0%E1%BB%A3ng_%282024%29_-_img_04.jpg/960px-B%C3%A1nh_M%C3%AC_Ph%C6%B0%E1%BB%A3ng_%282024%29_-_img_04.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "own": true,
  "file": "File:Bánh Mì Phượng (2024) - img 04.jpg"
 },
 "hoian|Madam Khanh - The Banh Mi Queen": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e3/B%C3%A1nh_m%C3%AC_%C4%91%E1%BA%ADu_h%C5%A9.jpg/960px-B%C3%A1nh_m%C3%AC_%C4%91%E1%BA%ADu_h%C5%A9.jpg",
  "dish": true,
  "file": "File:Bánh mì đậu hũ.jpg"
 },
 "hoian|Morning Glory Restaurant Hoi An": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/ca/Rau_mu%E1%BB%91ng_x%C3%A0o_t%E1%BB%8Fi%2C_th%C3%A1ng_4_n%C4%83m_2018.jpg/960px-Rau_mu%E1%BB%91ng_x%C3%A0o_t%E1%BB%8Fi%2C_th%C3%A1ng_4_n%C4%83m_2018.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "dish": true,
  "file": "File:Rau muống xào tỏi, tháng 4 năm 2018.jpg"
 },
 "hoian|Bale Well Restaurant": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c0/L%E1%BB%85_h%E1%BB%99i_%E1%BA%A9m_th%E1%BB%B1c_C%E1%BB%ADa_Vi%E1%BB%87t_th4n2023_%C4%91%E1%BA%B7c_s%E1%BA%A3n_b%C3%A1nh_x%C3%A8o_v%C3%A0ng_gi%C3%B2n_%281%29.jpg/960px-L%E1%BB%85_h%E1%BB%99i_%E1%BA%A9m_th%E1%BB%B1c_C%E1%BB%ADa_Vi%E1%BB%87t_th4n2023_%C4%91%E1%BA%B7c_s%E1%BA%A3n_b%C3%A1nh_x%C3%A8o_v%C3%A0ng_gi%C3%B2n_%281%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "dish": true,
  "file": "File:Lễ hội ẩm thực Cửa Việt th4n2023 đặc sản bánh xèo vàng giòn (1).jpg"
 },
 "hoian|Miss Ly Cafeteria": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4e/Cao_l%E1%BA%A7u_H%E1%BB%99i_An_%282024%29.jpg/960px-Cao_l%E1%BA%A7u_H%E1%BB%99i_An_%282024%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "dish": true,
  "file": "File:Cao_lầu_Hội_An_(2024).jpg"
 },
 "hoian|White Rose Restaurant Hoi An": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/41/B%C3%A1nh_bao_b%C3%A1nh_v%E1%BA%A1c_-_hoi_an_%282024%29.jpg/960px-B%C3%A1nh_bao_b%C3%A1nh_v%E1%BA%A1c_-_hoi_an_%282024%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "dish": true,
  "file": "File:Bánh bao bánh vạc - hoi an (2024).jpg"
 },
 "hoian|Mango Mango Hoi An": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d1/G%E1%BB%8Fi_Xo%C3%A0i_at_Anh_and_Chi.jpg/960px-G%E1%BB%8Fi_Xo%C3%A0i_at_Anh_and_Chi.jpg",
  "dish": true,
  "file": "File:Gỏi Xoài at Anh and Chi.jpg"
 },
 "nhatrang|Nem Nướng Đặng Văn Quyên": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cf/Nem_n%C6%B0%E1%BB%9Bng.jpg/960px-Nem_n%C6%B0%E1%BB%9Bng.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "dish": true,
  "file": "File:Nem_nướng.jpg"
 },
 "nhatrang|Lanterns Restaurant Nha Trang": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/25/Vietnamese_cuisine_-_table_serving.jpg/960px-Vietnamese_cuisine_-_table_serving.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "dish": true,
  "file": "File:Vietnamese cuisine - table serving.jpg"
 },
 "nhatrang|Louisiane Brewhouse": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e7/Michaeljacksonbierglazen.jpg/960px-Michaeljacksonbierglazen.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "dish": true,
  "file": "File:Michaeljacksonbierglazen.jpg"
 },
 "nhatrang|Bún Chả Cá Nguyên Loan": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/32/B%C3%BAn_ch%E1%BA%A3_c%C3%A1%2C_th%C3%A1ng_8_n%C4%83m_2018.JPG/960px-B%C3%BAn_ch%E1%BA%A3_c%C3%A1%2C_th%C3%A1ng_8_n%C4%83m_2018.JPG?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "dish": true,
  "file": "File:Bún chả cá, tháng 8 năm 2018.JPG"
 },
 "dalat|Bánh Căn Nhà Chung": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/88/B%C3%A1nh_c%C4%83n_in_phan_rang%2C_vietnam.jpg/960px-B%C3%A1nh_c%C4%83n_in_phan_rang%2C_vietnam.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "dish": true,
  "file": "File:Bánh_căn_in_phan_rang,_vietnam.jpg"
 },
 "dalat|Góc Hà Thành": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/08/Hotpot_1212-0701.jpg/960px-Hotpot_1212-0701.jpg",
  "dish": true,
  "file": "File:Hotpot 1212-0701.jpg"
 },
 "dalat|An Cafe Dalat": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ec/Ca_Phe_Sua_Da.jpg/960px-Ca_Phe_Sua_Da.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "dish": true,
  "file": "File:Ca Phe Sua Da.jpg"
 },
 "dalat|Bánh Tráng Nướng Dì Đinh": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fd/B%C3%A1nh_tr%C3%A1ng_n%C6%B0%E1%BB%9Bng_TP._H%E1%BB%93_Ch%C3%AD_Minh_-_street_food_in_Ho_Chi_Minh_City%2C_Vietnam.jpg/960px-B%C3%A1nh_tr%C3%A1ng_n%C6%B0%E1%BB%9Bng_TP._H%E1%BB%93_Ch%C3%AD_Minh_-_street_food_in_Ho_Chi_Minh_City%2C_Vietnam.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "dish": true,
  "file": "File:Bánh_tráng_nướng_TP._Hồ_Chí_Minh_-_street_food_in_Ho_Chi_Minh_City,_Vietnam.jpg"
 },
 "dalat|Windmills Coffee Dalat": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/56/Coffee_GL_2020.jpg/960px-Coffee_GL_2020.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "dish": true,
  "file": "File:Coffee_GL_2020.jpg"
 },
 "saigon|Phở Hòa Pasteur": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3d/Ph%E1%BB%9F_b%C3%B2_in_a_German_restaurant_02.jpg/960px-Ph%E1%BB%9F_b%C3%B2_in_a_German_restaurant_02.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "dish": true,
  "file": "File:Phở bò in a German restaurant 02.jpg"
 },
 "saigon|Cục Gạch Quán": {
  "src": "https://upload.wikimedia.org/wikipedia/commons/a/a0/Canhchua2.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
  "dish": true,
  "file": "File:Canhchua2.jpg"
 },
 "saigon|Bếp Mẹ Ỉn": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c6/Vietnamese_Street_Food_02.jpg/960px-Vietnamese_Street_Food_02.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "dish": true,
  "file": "File:Vietnamese Street Food 02.jpg"
 },
 "saigon|Ốc Đào": {
  "src": "https://upload.wikimedia.org/wikipedia/commons/8/8f/%C4%82n_m%C3%B3n_%E1%BB%91c_m%C3%B3ng_tay_%E1%BB%9F_qu%C3%A1n_S%C3%A0i_G%C3%B2n_n%C4%83m_2013_%2820130518_212422%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "dish": true,
  "file": "File:Ăn món ốc móng tay ở quán Sài Gòn năm 2013 (20130518 212422).jpg"
 },
 "saigon|Secret Garden Restaurant Saigon": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b0/C%C6%A1m_T%E1%BA%A5m%2C_Da_Nang%2C_Vietnam.jpg/960px-C%C6%A1m_T%E1%BA%A5m%2C_Da_Nang%2C_Vietnam.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "dish": true,
  "file": "File:Cơm_Tấm,_Da_Nang,_Vietnam.jpg"
 },
 "saigon|Propaganda Bistro": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/95/B%C3%B2_n%C6%B0%E1%BB%9Bng_l%C3%A1_l%E1%BB%91t_t%E1%BA%A1i_Manchester.jpg/960px-B%C3%B2_n%C6%B0%E1%BB%9Bng_l%C3%A1_l%E1%BB%91t_t%E1%BA%A1i_Manchester.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "dish": true,
  "file": "File:Bò nướng lá lốt tại Manchester.jpg"
 },
 "mekong|Sao Hôm Restaurant Cần Thơ": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/aa/C%C3%A1_l%C3%B3c_%C4%91%E1%BB%93ng_n%C6%B0%E1%BB%9Bng_trui_3.jpg/960px-C%C3%A1_l%C3%B3c_%C4%91%E1%BB%93ng_n%C6%B0%E1%BB%9Bng_trui_3.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "dish": true,
  "file": "File:Cá lóc đồng nướng trui 3.jpg"
 },
 "mekong|Hủ Tiếu Cái Răng": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2a/Hu_Tieu_Nam_Vang.jpg/960px-Hu_Tieu_Nam_Vang.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "dish": true,
  "file": "File:Hu_Tieu_Nam_Vang.jpg"
 },
 "phuquoc|Xin Chào Seafood Restaurant Phu Quoc": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/be/Live_seafood_for_sale_in_Phu_Quoc_night_market_Vietnam.jpg/960px-Live_seafood_for_sale_in_Phu_Quoc_night_market_Vietnam.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "dish": true,
  "file": "File:Live seafood for sale in Phu Quoc night market Vietnam.jpg"
 },
 "phuquoc|Ra Khơi Phu Quoc": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cb/G%E1%BB%8Fi_C%C3%A1_Tr%C3%ADch.jpg/960px-G%E1%BB%8Fi_C%C3%A1_Tr%C3%ADch.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "dish": true,
  "file": "File:Gỏi Cá Trích.jpg"
 },
 "saigon|Bánh Mì Huỳnh Hoa": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/89/Special_Baguette_%28B%C3%A1nh_m%C3%AC%29_-_Banh_Mi_Ancient_Saigon_2024-12-20.jpg/960px-Special_Baguette_%28B%C3%A1nh_m%C3%AC%29_-_Banh_Mi_Ancient_Saigon_2024-12-20.jpg",
  "dish": true,
  "file": "File:Special Baguette (Bánh mì).jpg"
 }
};

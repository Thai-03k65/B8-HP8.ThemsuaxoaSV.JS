/* Kiến thức */
/* - Tìm hiểu mảng trong JS */
/* - Khai báo và sử dụng mảng */
/* - Vận dụng các mảng vào dự án bài học */

/* 1. Khai báo mảng */
/* có 2 cách thông thường để khai báo mảng */
/* Cách 1: sử dụng từ khoá new Array() */

var name_array = new Array();
//Hoặc
var name_array = new array(1,2,3)

/* Cách 2: Khởi tạo giá trị lúc khai báo luôn. Khai báo với cặp dáu ngoặc vuông */

var name_array = [];
//Hoặc
var name_array = [1,2,3]

/* 2. Truy xuất các phần tử trong mảng */
/* Dùng cú pháp : tenmang[vitri] */
var t = new array(1,2,3);
alert(t[0]); //kết quả là 1
alert(t[1]); //kết quả là 2
/* Như vậy phần tử đầu tiên sẽ có số chỉ mục là 0, phần tử thứ 2 là 1,.... */

/* 3. In mảng ra trình duyệt */
/* Để hiển thị các phần tử ra ngoài trình duyệt chúng ta sẽ sử dụng hàm array.join() */
var t = new Array (1,2,3);
document.write(t.join()); // kết quả 1, 2, 3

/* 4. Sử dụng vòng lặp để lặp mảng trong JS */
/* Bài toán kinh điển: Đếm tổng số phần tử trong mảng */
var name_array = [1,2,3];
for (var i = 0; i < name_array.length; i++){
    document.write(name_array[i]);
}
//Hoặc
var name_array = [1, 2, 3];
var index = 0;
while (index <name_array.length){
    document.write(name.Array[index]);
    index ++;
}



let products = [
    { id: "P01", name: "Laptop Macbook Pro M3", price: 2000, category: "Laptop", inStock: true },
    { id: "P02", name: "Chuột không dây logitech", price: 45, category: "Phụ kiện", inStock: true },
    { id: "P03", name: "Bàn phím cơ Keychron", price: 95, category: "Phụ kiện", inStock: false },
    { id: "P04", name: "Màn hình Dell UltraSharp", price: 450, category: "Màn hình", inStock: true },
    { id: "P05", name: "Tai nghe Sony WH-1000XM5", price: 350, category: "Phụ kiện", inStock: true },
]
const searchProduct = (products, id) => {
    const findProduct = products.find((products) => products.id === id)
    return findProduct
}
const checkProduct = (products, price) => {
    const checkProducts = product.every((products) => products.price > 0)
    return checkProducts
}
let choice = []
do{
    choice = +prompt(`
        1. Tìm kiếm id
        2. Kiểm tra kho hàng
        3. Chuẩn hóa dữ liệu hiển thị
        0. Thoát chương trình
        `)
    switch (choice) {
        case 1:
            const searchProducts = +prompt("Nhập mã id của sản phẩm")
            const resultSearch = searchProduct(products)
            if(resultSearch){
                console.log("Id này có tồn tại trong kho");
            }else{
                console.log("Id này không tồn tại trong kho");
            }
            break;
        case 2:
            const resultCheck = checkProduct(products)
            if(resultCheck){
                console.log("Tất cả sản phẩm hợp lệ!");
            }else{
                console.log("Kho hàng này có đơn hàng giá không hợp lệ!");
            }
        case 0:
            alert("Thoát chương trình!")
            break;
        default:
            alert("Yêu cầu nhập vào không hợp lệ, vui lòng nhập lại!")
            break;
    }
}while(choice !== 0)
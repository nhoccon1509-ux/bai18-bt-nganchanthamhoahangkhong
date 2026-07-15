/**
 * HỆ THỐNG ĐIỀU KHIỂN TECHDRONE (LEGACY CODE)
 * LỖI NGHIÊM TRỌNG: Trạng thái vật lý bị phơi bày (Lack of Encapsulation)
 */

class SecureDrone {
    #altitude
    #battery
    constructor(id) {
        this.id = id;
        this.#altitude = 0; // Độ cao (m) - LỖI: Public
        this.#battery = 100; // Pin (%) - LỖI: Public
    }
    
changeAltitude(meters) {
    if (this.#battery <= 0) {
        console.log("Drone đã hết pin không thể nhận lệnh bay!");
        return;
    }
    let newAltitude = this.#altitude + meters;
    //Giới hạn bay không được thấp hơn 0
    if (newAltitude < 0) {
        newAltitude = 0;
    }
    //Giới hạn bay không được lớn hơn 120
    if (newAltitude > 120) {
        newAltitude = 120;
    }
    this.#altitude = newAltitude;
    //Mỗi lần thay đổi độ cao pin -1%
    this.#battery--;
    console.log(
        `Độ cao: ${this.#altitude}m | Pin ${this.#battery}%`
    );
}
    getStatus() {
        return {
            altitude: this.#altitude,
            battery: this.#battery
        };
    }
}
// ====================== Demo ======================
const deliveryDrone = new SecureDrone("DRN-99");

// Bay lên 50m
deliveryDrone.changeAltitude(50);

// Bay xuống 20m
deliveryDrone.changeAltitude(-20);

// In trạng thái
console.log(deliveryDrone.getStatus());

// ==================== Thử hack ====================

// Hack 1: Gán trực tiếp private field
// deliveryDrone.#altitude = 1000;
// => SyntaxError: Private field '#altitude' must be declared in an enclosing class

// Hack 2: Bay lên 200m trong một lần
deliveryDrone.changeAltitude(200);
// => Độ cao sẽ chỉ là 120m (không vượt trần)

// Hack 3: Truyền sai kiểu dữ liệu
deliveryDrone.changeAltitude("mười mét");
// => "Lệnh bay không hợp lệ!"

// Trạng thái cuối
console.log(deliveryDrone.getStatus());
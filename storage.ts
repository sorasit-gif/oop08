interface StorageService {
    save(data: string): void;
    load(): string;
}
class cloudStorage implements StorageService {
    private data: string="";
    save(data: string): void {
        this.data = data;
        console.log(`Data saved to cloud storage: ${data}`);
    }
    load(): string {
        return this.data;
    }
}
const storage1 : StorageService = new cloudStorage();
storage1.save("Hello Cloud");
console.log(storage1.load());
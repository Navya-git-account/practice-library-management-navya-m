class libraryItem {

    constructor (title, id) {

        this.title = title;
        this.id = id;
        this.isAvailable = true;

    }

    checkOut() {

        if ( !this.isAvailable) {

            console.log(` "${this.title}" is already checked out.`);
            return;
        }
        this.isAvailable = false;
        console.log( ` you have checked out " ${this.title}".`)
        
    }

    returnItem() {
        if (this.isAvailable) {
            console.log(` "${this.title} " was not checked out.`)
            return;
            }
            this.isAvailable = true
            console.log (` "${this.title}" has been returned and is now available.`);
            
        }
    displayInfo() {
        console.log(`Title: ${this.title}`);
        console.log(`ID: ${this.id}`);
        console.log(`Available: ${this.isAvailable ? "Yes" : "No"}`);
  }

}

class Book extends libraryItem {

    constructor (title, id, author, genre) {
        super(title, id);
        this.author = author;
        this.genre = genre;

    }
    displayInfo() {
        super.displayInfo();
        console.log(`Author: ${this.author}`);
        console.log(`Genre: ${this.genre}`);
        console.log("------------------------------");
  }
    
}

class DVD extends libraryItem {

    constructor(title, id, director, duration) {
        super(title, id);
        this.director = director;
        this.duration = duration;
    }
    displayInfo() {
        super.displayInfo();
        console.log(`Director: ${this.director}`);
        console.log(`Duration: ${this.duration} minutes`);
        console.log("------------------------------");
  }
}

class Magazine extends libraryItem {

    constructor(title, id, issueNumber, publisher) {
        super();
        this.issueNumber = issueNumber;
        this.publisher = publisher;
    }
    displayInfo() {
        super.displayInfo();
        console.log(`Issue Number: ${this.issueNumber}`);
        console.log(`Publisher: ${this.publisher}`);
        console.log("------------------------------");
  }
}


let book1 = new Book("The Great Gatsby", 101, "F. Scott Fitzgerald", "Classic");
let dvd1 = new DVD("Inception", 202, "Christopher Nolan", 148);
let mag1 = new Magazine("National Geographic", 303, 89, "NatGeo Publishing");

// Display item info
book1.displayInfo();
dvd1.displayInfo();
mag1.displayInfo();

console.log("\n=== Borrowing & Returning ===");
book1.checkOut();
book1.checkOut(); // should show "already checked out"
book1.returnItem();
book1.returnItem(); // should show "was not checked out"

dvd1.checkOut();
dvd1.checkOut();
dvd1.returnItem();
dvd1.returnItem();

mag1.checkOut();
mag1.checkOut();
mag1.returnItem();
mag1.returnItem();


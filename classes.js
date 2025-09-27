class student {
    constructor (name) {
        this.name = name;
    }
    greet (){
        console.log("hello, i am " + this.name);
    }
    }
    const student1 = new student("wunmi");
    student1.greet();

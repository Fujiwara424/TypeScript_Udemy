// const user = {
//     Name :'田中',
//     Email : 'hoge@email.com',
//     Age : 30
// }

// console.log(user.userName)
// console.log(user.UserEmail)
// console.log(user.UserAge)

// function greet(name, age = 20){
//     console.log(`こんにちは、${name}さん (${age}歳)`);
// }

// greet('tanaka',30);
// greet('yamada');
class user {
    constructor(name,age){
        this.name =name;
        this.age = age;
    }

    greet(){
        return `こんにちは、${this,this.name}です`
    }
}

class AdminUser extends User{
    constructor(name,age,role){
        super(name,age);
        this.role = role;
    }
}



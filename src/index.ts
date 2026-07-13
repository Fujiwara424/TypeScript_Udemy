//型注釈
// let userName:string = '太郎';
// let age: number = 30;
// let isStudent: boolean = true;

//型推論
// let userName = '太郎';
// let age = 30;
// let isStudent = true;


// // userName = 123;

// //関数宣言
// function add1(a:number,b:number):number{
//     return a + b;
// }

// //アロー関数
// const add2 = (a: number, b:number): number => {
//     return a + b ;
// }

// add1(5,3);
// add1(5,'3');


// NaN (Not a Number)
// let result1: number = 0/ 0;
// console.log(Number.isNaN(result1));

// let result2: number = parseInt('hello')
// console.log(result2);

// Infinity
// let result3: number = 1/ 0;
// console.log(result3);
// console.log(result3 === Infinity);
// console.log(Number.isFinite(result3));
// let result4: number = -1/ 0;
// console.log(result4);

//配列型
//角かっこを使う記法
// let names: string[] = ['taro','hinako','jiro'];
// let ages: number[] = [25,30,35];
// let flags: boolean[] = [true,false,true]

//ジェネリックを使う記法
// Array<型名>
// let names: Array<string> = ['taro','hinako','jiro'];
// let ages: Array<number> = [25,30,35];
// let flags: Array<boolean> = [true,false,true]

// names.push('sabulo');
// names.push(222);

//オブジェクト型

// let user: {name: string, age:number, address:{city:string, zipCode: string}
// } ={
//     name: 'tanaka',
//     age:25,
//     address: {
//         city: '東京都',
//         zipCode: '000-0000'
//     }
// }

// any型
// let value: any ='test';
// value =123;
// value =true;
// value ={};

// let user: any = {name: 'tanaka'};
// console.log(user.nameaaa);
// console.log(user.nameaaa.toUpperCase());

// function process(value:any){
//     if(typeof value === 'string'){
//         return value.toUpperCase
//     }
//     else if(typeof value === 'number'){
//         return value.toString();
//     }
//     else if(typeof value === 'boolean'){
//         return value ? 'true':'false'
//     }
//     else{
//         return '処理できない方です'
//     }
// }

//unknown型
// let value: unknown = 'test';
// if(typeof value === 'string'){
//     value.toUpperCase();
// }

// void型
// void : 「空の」「無効な」

// function greet(name: string): void{
//     console.log('こんにちは,${name}さん');
//     return;
// }

// console.log('test');
// alert('test');

// デフォルト引数
// function greet(name: string, age :number = 20){
//     console.log(`こんにちは、${name}さん (${age}歳)`);
// }

// greet('tanaka',30);
// greet('yamada');

//オプション引数
// function greet(name: string ,age?: number): void{
//     if(age !== undefined){
//         console.log(`こんにちは、${name}さん (${age}歳)`);
//     }
//     else{
//         console.log(`こんにちは、${name}さん`);
//     }
// }

// greet('tanaka',30);
// greet('yamada');

//Union型
// let input: string | number | boolean;
// input ='hello';
// input = 123;
// input = true;

// function processId(id: string | number): string{
//     if(typeof id === 'string'){
//         return id.toUpperCase();
//     }
//     else{
//         return id.toString();
//     }
// }

// Literal型
// let size: 'small' | 'medium' | 'large';
// size = 'small';
// size = 'medium';
// size = 'large';
// size = 'XL'; //エラー

// let httpStatus: 200 | 404 | 500;
// httpStatus = 200;
// httpStatus = 404;
// httpStatus = 403;

// 型アサーション
// let value: any ='Hello';
// let valueLength: number = (value as string).length;

// const btn = document.getElementById('submit') as HTMLButtonElement;
// btn.disabled = true;

// Tuple型
// let user:[string,number] =['tanaka',30]

// Enum型
// enum Gender{
//     Male,
//     Female,
//     Other
// }
// let userGender: Gender = Gender.Male
// console.log(userGender);
// console.log(Gender.Female);

// enum httpStatus{
//     OK = 200,
//     NotFound = 404,
//     InternalServerError = 500
// }
// console.log(httpStatus.OK);

// enum Gender{
//     Male = 'male',
//     Female ='female',
//     Other ='other'
// }
// console.log(Gender.Male);

// interface User{
//     name: string;
//     age: number;
// }

// const user1: User ={
//     name:'tanaka',
//     age:26
// }

// interface Caluculator{
//     (x: number, y: number): number;
// }

// const add: Caluculator = (x,y) =>{
//     return x + y;
// }
// console.log(add(5,3));

// const multiply: Caluculator = (x,y) =>{
//     return x * y;
// }
// console.log(multiply(5,3));

// interface EventHandler{
//     (message: string): void;
// }

// function process(input: string, handler:EventHandler): void{
//     handler(`処理完了: ${input}`);
// }

// const logger: EventHandler = (message) =>{
//     console.log(message);
// }

// process('テストデータ',logger);

// オプショナルプロパティ
// interface User{
//     name: string;
//     age?: number;
//     emall?: string;
// }

// const user: User = {
//     name:'tanaka',
//     age: 30
// }
// console.log(user.emall);

// readonly
// interface User{
//     readonly id: number;
//     name: string;
// }

// const user:User = {
//     id: 1,
//     name: 'tanaka'
// }

// // user.id = 2;
// user.name = 'yamada'

//ネストしたInterface
// interface Product{
//     id: number;
//     name: string;
//     price: number;
// }

// interface OrderItem{
//     product: Product;
//     quantity: number;
// }

// const orderItem: OrderItem ={
//     product: {
//         id:1,
//         name:'ノートパソコン',
//         price:98000,
//     },
//     quantity:1
// }

// interface Order{
//     id: number;
//     customerName: string;
//     items: OrderItem[];
// }

// const order: Order ={
//     id: 1001,
//     customerName:'tanaka',
//     items: [
//         {
//             product: {
//                 id: 1,
//                 name: 'ノートパソコン',
//                 price: 98000,
//             },
//             quantity:1
//         },
//         {
//             product: {
//                 id: 2,
//                 name: 'マウス',
//                 price: 2000,
//             },
//             quantity:1
//         },
//     ]
// }

//型エイリアス
// type User ={
//     id: number;
//     name: string;
//     email: string;
// };

// const user: User = {
//     id: 1,
//     name:'tanaka',
//     email:'hogoho.hoge.com'
// }

// type Status = 'loadig' | 'success' | 'error';
// function checkStatus(Status: Status):void{
//     console.log(`ステータス: ${status}`);
// }

// type Caluculator =(x:number, y:number) => number;

// const add: Caluculator = (x,y) =>{
//     return x + y;
// }
// console.log(add(5,3))

// type EventHandler = (message: string) => void;

// function process(input: string, handler: EventHandler): void{
//     handler(`処理完了:${input}`);
// }

// const logger: EventHandler = (message) =>{
//     console.log(message);
// }

// process(`テストデータ`, logger);

// type UserId =number;
// type Language = 'ja' | 'en';

// type User ={
//     id: UserId;
//     name: string;
//     preferences:{
//         Language: Language;
//     }
// }

// const user1: User ={
//     id: 1,
//     name: 'tanaka',
//     preferences:{
//         Language: 'ja'
//     },
// };

// const user2: User ={
//     id: 3,
//     name: 'satou',
//     preferences:{
//         Language: 'en'
//     },
// };

// const users: User[] = [user1,user2];

// function getUserByUserId(id: UserId): User | null{
//     return users.find(user => user.id === id) || null;
// }

// extends
// interface User{
//     id: number;
//     name: string;
// }

// interface AdminUser extends User{
//     role: 'super' | 'sub';
// }

// interface ContactInfo{
//     phone: string;
//     address: string;
// }

// interface PremiumUser extends User,ContactInfo{
//     joinDate: string;
// }

// const admin: AdminUser = {
//     id: 1,
//     name: 'tanaka',
//     role: 'super',
// }

// type PersonalInfo = {
//     name: string;
//     age:number;
// };

// type ContactInfo = {
//     email: string;
// }

// type UserProfile = PersonalInfo & ContactInfo;

// const user: UserProfile ={
//     name: 'tanaka',
//     age:30,
//     email:'hogege@co.jp',
// };

class user {
    name: string;
    age: number;
    constructor(name: string,age: number){
        this.name =name;
        this.age = age;
    }
}

const user1 = new user('tanaka',30);
const user2 = new user('satou',25);


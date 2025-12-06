let person={
   ism:'Hayotxon',
   yosh:15,
   manzil:'Navroz MFY',
   info:function(){
      return `Ismi ${this.ism} u ${this.yosh} da
      manzil ${this.manzil}`
   },
   talim:{
      maktab:1,
      sinf:9
   }
}
console.log(person);
console.log(person.ism);
person.ism="Bonu"
person.manzil='Chobolonchi MFY'
person.pid='ad666666'
console.log(person.info())
console.log(person['ism']) 
console.log(person.talim.sinf)
console.log(Object.keys(person))
console.log(Object.values(person))
console.log(Object.entries(person))
let a={ism:'Behruz'}
let b={fam:'Yunusboyev'}
console.log(Object.assign(b,a))
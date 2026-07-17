export default class Weapon{


constructor(){

 this.cooldown=300

 this.lastShot=0

}



//射击

shoot(player,enemies){


 let now =
 Date.now()


 if(
 now-this.lastShot<
 this.cooldown
 ){

 return false

 }


 this.lastShot=now



 enemies.forEach(enemy=>{


  let dx=
  enemy.x-player.x


  let dy=
  enemy.y-player.y



  let distance =
  Math.sqrt(
   dx*dx+
   dy*dy
  )



  //攻击范围

  if(distance<5){


   let angle =
   Math.atan2(
    dy,
    dx
   )


   let diff =
   Math.abs(
    angle-player.angle
   )



   if(diff<0.3){


    enemy.hp-=25


   }


  }


 })


 return true

}


}
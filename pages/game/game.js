import Weapon 
from "../../common/weapon"
import EntityManager from "../../common/entity"
import maze from "../../common/maze"

export default {


data:{


 hp:100,


 energy:50,


 treasure:0,


 message:"寻找8个宝藏",


 player:{


  x:1.5,


  y:1.5,


  angle:0


 },


 enemies:[],


 bullets:[]


},



onInit(){


 this.createGame()



},



createGame(){


 console.log(
  "Maze Created"
 )


},



}
import RayCaster from "../../common/raycaster"

import MAP from "../../common/maze"
onInit(){


 let canvas =
 this.$element(
 "mazeCanvas"
 )


 let ctx =
 canvas.getContext(
 "2d"
 )


 this.raycaster =
 new RayCaster(MAP)



 this.ctx=ctx



 this.loop()


}
loop(){


 this.raycaster.render(

  this.ctx,

  this.player

 )



 setTimeout(()=>{

  this.loop()

 },33)



}
speed:0.2,
turnSpeed:0.15
player:{

 x:1.5,

 y:1.5,

 angle:0

}
touchStart:null,


onTouchStart(e){

 this.touchStart =
 {
  x:e.touches[0].screenX,
  y:e.touches[0].screenY
 }

},


onTouchEnd(e){


 let end =
 {
  x:e.changedTouches[0].screenX,
  y:e.changedTouches[0].screenY
 }



 let dx =
 end.x-this.touchStart.x


 let dy =
 end.y-this.touchStart.y



 //前进

 if(dy < -40){

   this.moveForward()

 }


 //后退

 else if(dy > 40){

   this.moveBack()

 }


 //左转

 else if(dx < -40){

   this.player.angle -=
   this.turnSpeed

 }


 //右转

 else if(dx > 40){

   this.player.angle +=
   this.turnSpeed

 }


}
moveForward(){


 let nx =
 this.player.x+
 Math.cos(this.player.angle)
 *
 this.speed



 let ny =
 this.player.y+
 Math.sin(this.player.angle)
 *
 this.speed



 if(
 this.canMove(nx,ny)
 ){

 this.player.x=nx

 this.player.y=ny

 }


}
moveBack(){


 let nx =
 this.player.x-
 Math.cos(this.player.angle)
 *
 this.speed



 let ny =
 this.player.y-
 Math.sin(this.player.angle)
 *
 this.speed



 if(
 this.canMove(nx,ny)
 ){

 this.player.x=nx

 this.player.y=ny

 }


}
canMove(x,y){


 let mx =
 Math.floor(x)


 let my =
 Math.floor(y)



 if(
 MAP[my][mx]==1
 ){

   return false

 }


 return true

}
this.entities =
new EntityManager(MAP)


this.entities.createTreasures()

this.entities.createEnemies()
loop(){


this.raycaster.render(
 this.ctx,
 this.player
)



if(
this.entities.checkTreasure(
 this.player
)
){

 this.treasure++


}


//胜利判断

if(this.treasure>=8){


 this.message=
 "🎉 YOU WIN!"


}



setTimeout(()=>{

this.loop()

},33)

}
import {
enemyAI
}
from "../../common/enemy"
this.entities.enemies
.forEach(e=>{


 enemyAI(
 e,
 this.player
 )


})
this.weapon=
new Weapon()
onClick(){


let fire =
this.weapon.shoot(

 this.player,

 this.entities.enemies

)


if(fire){


 this.message=
 "🔫 Laser!"


}


}
enemyAttack(enemy){


let dx =
enemy.x-this.player.x


let dy =
enemy.y-this.player.y


let d =
Math.sqrt(
dx*dx+
dy*dy
)



if(d<1){


this.hp-=5



this.vibrate()


}



}
vibrate(){


try{


this.$app.device.vibrate(
100
)


}catch(e){


console.log(e)

}


}
if(this.hp<=0){


this.message=
"💀 GAME OVER"


return


}
this.entities.enemies =
this.entities.enemies.filter(
(e)=>e.hp>0
)
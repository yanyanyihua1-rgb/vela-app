export default class RayCaster {


constructor(map){

 this.map = map

 this.width = 352

 this.height = 400

 this.fov = Math.PI / 3

}



render(ctx,player){


 //天空

 ctx.fillStyle="#050510"

 ctx.fillRect(
 0,
 0,
 this.width,
 this.height/2
 )


 //地面

 ctx.fillStyle="#101010"

 ctx.fillRect(
 0,
 this.height/2,
 this.width,
 this.height/2
 )



 //射线数量

 let rays = 80


 for(
 let i=0;
 i<rays;
 i++
 ){


  let angle =
  player.angle -
  this.fov/2 +
  i/rays*this.fov



  let distance =
  this.cast(
   player.x,
   player.y,
   angle
  )



  //鱼眼修正

  distance *=
  Math.cos(
   angle-player.angle
  )



  let wallHeight =
  this.height /
  distance



  let x =
  i*
  (this.width/rays)



  ctx.fillStyle =
  "#555"



  ctx.fillRect(

   x,

   this.height/2-wallHeight/2,

   this.width/rays+1,

   wallHeight

  )


 }


}



//寻找墙距离

cast(x,y,angle){


 let distance=0


 while(distance<20){


  let nx =
  x+
  Math.cos(angle)
  *distance



  let ny =
  y+
  Math.sin(angle)
  *distance



  let mx =
  Math.floor(nx)



  let my =
  Math.floor(ny)



  if(
   this.map[my] &&
   this.map[my][mx]==1
  ){

   return distance

  }



  distance+=0.05


 }


 return 20


}


}
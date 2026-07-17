export default class EntityManager{


constructor(map){

 this.map=map

 this.treasures=[]

 this.enemies=[]

}


//生成8个宝藏

createTreasures(){


 let count=0


 while(count<8){


  let x=
  Math.floor(
   Math.random()*this.map[0].length
  )


  let y=
  Math.floor(
   Math.random()*this.map.length
  )


  if(this.map[y][x]==0){


   this.treasures.push({

    x:x+0.5,

    y:y+0.5,

    collected:false

   })


   count++

  }

 }

}



//生成敌人

createEnemies(){


 this.enemies=[

 {
  x:5.5,
  y:3.5,
  hp:50,
  speed:0.02
 }

 ]


}



//检测宝藏

checkTreasure(player){


 this.treasures.forEach(t=>{


  if(!t.collected){


   let d=Math.sqrt(

    (player.x-t.x)**2+

    (player.y-t.y)**2

   )


   if(d<0.5){

    t.collected=true

    return true

   }

  }


 })


 return false

}


}
export function enemyAI(
enemy,
player
){


let dx =
player.x-enemy.x


let dy =
player.y-enemy.y


let distance =
Math.sqrt(
dx*dx+dy*dy
)



//发现玩家

if(distance<6){


 enemy.x +=
 dx/distance*
 enemy.speed


 enemy.y +=
 dy/distance*
 enemy.speed


}



}
prompt("hi, Please enter your question");
var itBall ={
    index: 0,
    advice: ["yes", "no", "not a chance", "try next time", "not at the moment", "not now", "yes yes yes"],
    shake: function(){this.index = Math.floor(Math.random() * this.advice.length)},
    look: function(){return this.advice[this.index]}
}; itBall.shake();
alert(itBall.look());

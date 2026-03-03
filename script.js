let ladder = {
    step: 0, 
    up: function () {
        this.step += 1;
        return this;
  },
    down: function () { 
        this.step -= 1;
        return this;
  },
    showStep: function () { 
        console.log('Current step:', this.step);
        return this;
  }
};

ladder.up();

ladder.up();

ladder.down();

ladder.showStep();

ladder.step = 0;
ladder.up().up().down().showStep();
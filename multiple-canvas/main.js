const sketch1 = (s) => {
	s.setup = () => {
		s.createCanvas(400, 400);
	};
	s.draw = () => {
		s.background('lightgreen');
	};
};

const sketch2 = (s) => {
	s.setup = () => {
		s.createCanvas(400, 400);
		s.background(0, 200, 200, 50);
	};
	s.draw = () => {};
};

const divSketch1 = new p5(sketch1, 'sketch1');
const divSketch2 = new p5(sketch2, 'sketch2');

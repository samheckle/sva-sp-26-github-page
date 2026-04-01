let backgroundSelect;

let selected;

let slider;

function setup() {
	// vanilla js to access how big the window is
	createCanvas(window.innerWidth, window.innerHeight);

	// use the DOM to manipulate the actual webpage
	// this is p5 specific
	// any function coming from p5 reference is probably explicit to p5
	backgroundSelect = createSelect();

	backgroundSelect.option('pink');
	backgroundSelect.option('lightblue');
	backgroundSelect.option('yellow');

	backgroundSelect.changed(bgChange);
	selected = backgroundSelect.selected();

	backgroundSelect.position(0, 0);

	slider = createSlider(80, 350);
	slider.position(0, 20);
}

function draw() {
	background(selected);

	let xPos = slider.value();
	rect(xPos, height / 2, 50);

	push();
	fill('purple');
	noStroke();
	circle(500, 400, 100);
	pop();
}

function bgChange() {
	selected = backgroundSelect.selected();
}

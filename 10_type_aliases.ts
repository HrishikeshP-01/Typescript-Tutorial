type Coordinate = [number, number];

function compareCoords(p1: Coordinate, p2: Coordinate): Coordinate {
    if (p1 > p2) { return p1; }
    return p2;
}

let x: Coordinate[] = [];

export const first = `
let secret;
let secretGrid = []; // H*W
let n = 3; // no of shares
let m = n; // no of subpixels per pixel of secret img
let shares = []; // 3D array: shares[i][r][col]
let H, W;

async function setup() {
  pixelDensity(1); // reduces pixel count on high-DPI displays 

  secret = await loadImage('secret.png');
  
  H = secret.height;
  W = secret.width; 
  
  secret.loadPixels();
  for (let r = 0; r < H; r++) {
    secretGrid[r] = [];
    for (let c = 0; c < W; c++) {
      let idx = 4 * (r * W + c);

      let red_col = secret.pixels[idx];
      let green_col = secret.pixels[idx + 1];
      let blue_col = secret.pixels[idx + 2];

      let bright = (red_col + green_col + blue_col) / 3;
      secretGrid[r][c] = bright < 128 ? 1 : 0;
    }
  }
}
`

export const second = `
const genShares = (secret, numShares) => {
  let H = secret.length;
  let W = secret[0].length

  let outShares = [];

  for (let i = 0; i < n; i++) {
    outShares[i] = []; // n shares

    for (let r = 0; r < H; r++) {
      outShares[i][r] = new Array(W*m).fill(0); // each share of dim H rows and W*m columns
    }
  }
      ...
}`;

export const third = `const shuffleArray = (arr) => {
  let copied = [...arr];
  for (let i = copied.length-1; i > 0; i--) {
    let j = floor(random(i+1));
    [copied[i], copied[j]] = [copied[j], copied[i]];
  };

  return copied;
}`;

export const fourth = `
const genShares = (secret, numShares) => {
  ...

  let baseRow = new Array(m).fill(0); // a particular row of a white pixel mtx
  baseRow[0] = 1;

  // Column indices [0, 1, ..., m - 1] for shuffling columns of the n x m basis matrix (for black pixels)
  let colPerm = [];
  for (let k = 0; k < m; k++) {
    colPerm.push(k);
  }
    ...

`;;

export const fifth = `
    for (let r = 0; r < H; r++) {
        for (let c = 0; c < W; c++) {
      
        if (secret[r][c] == 0) {
            // White pixel
            let pattern = shuffleArray(baseRow);

            for (let i = 0; i < n; i++) {
                for (let k = 0; k < m; k++) {
                    outShares[i][r][c*m + k] = pattern[k];
                }
            }
        } else {
            // black pixel
        ...
`;

export const sixth = `} else {
        // black pixel
        colPerm = shuffleArray(colPerm);

        let mtx = []; /// basis matrix for black pixel, n x m
        for (let i = 0; i < n; i++) {
          mtx[i] = new Array(m).fill(0);
        }

        // we loop over every sub pixel of the black pixel and assign a 1 to the corresponding row of the basis matrix
        for (let k = 0; k < m; k++) {
          mtx[colPerm[k]][k] = 1;
        }
        // Copy row i (length m) into share i at image row r, columns [c*m .. c*m + m - 1]
        for (let i = 0; i < n; i++) {
          for (let k = 0; k < m; k++) {
            outShares[i][r][c * m + k] = mtx[i][k];
          }
        }
        
      }
      
    }
  }
  
  return outShares;
}`;

export const seventh = `
const stackTwoShares = (shareA, shareB) => {
  let rows = shareA.length;
  let cols = shareA[0].length;
  
  let stacked = []

  for (let r = 0; r < rows; r++) {
    stacked[r] = new Array(cols);
    for (let c = 0; c < cols; c++) {
      stacked[r][c] = shareA[r][c] | shareB[r][c];
    } 
  }

  return stacked;
}`;

export const eighth = `const gridToImage = (grid) => {
  let rows = grid.length;
  let cols = grid[0].length;

  let img = createImage(cols, rows);
  img.pixelDensity(1);
  img.loadPixels();
  

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
        let idx = 4 * (r * cols + c);    
        let val = grid[r][c] === 0 ? 255 : 0;
        img.pixels[idx] = val;
        img.pixels[idx + 1] = val;
        img.pixels[idx + 2] = val;
        img.pixels[idx + 3] = 255;
    }
  }

  img.updatePixels();
  return img;
}`;

export const ninth = `
async function setup() {
...
  shares = genShares(secretGrid, n, m);
  background(0);

  let decodedGrid = stackTwoShares(shares[0], shares[1]);

  let share0Img = gridToImage(shares[0]);
  let share1Img = gridToImage(shares[1]);
  let decodedImg = gridToImage(decodedGrid);

  let gap = 10;
  createCanvas(W * m, H * 4 + gap * 3);
  background(220);

  image(secret, 0, 0);
  image(share0Img, 0, H + gap);
  image(share1Img, 0, (H + gap) * 2);
  image(decodedImg, 0, (H + gap) * 3);

  noLoop();
}
`;
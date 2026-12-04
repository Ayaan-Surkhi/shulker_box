import Link from "next/link";
import styles from "../BlogPost.module.scss";
import CodeBlock from "@/components/CodeBlock/CodeBlock";
import Latex from "@/components/Latex/Latex";
import { blog } from "./blog";
import { eighth, fifth, first, fourth, ninth, second, seventh, sixth, third } from "./code_blocks/blocks";

export const metadata = {
  title: `${blog.title} | The Shulker Box`,
  description: blog.description,
};

export default function FluidSimulation() {
  return (
    <main className={styles.page}>
      <Link className={styles.back} href="/blogs">
        ← Back to The Shulker Box
      </Link>
      <article>
        <header className={styles.header}>
          <div className={styles.meta}>
            <time dateTime={blog.date}>{blog.date}</time>
            <span aria-hidden="true">·</span>
            <span>{blog.readingTime}</span>
            <span aria-hidden="true">·</span>
            <span>{blog.category}</span>
          </div>
          <h1 className={styles.title}>{blog.title}</h1>
          <p className={styles.description}>{blog.description}</p>
        </header>

        <div className={styles.content}>
            <h1>
                Some Background
            </h1>

            <p>
                This semester at uni, I had a few math courses, one being algebraic structures.
                Implementation of this particular cryptographic technique doesn't necessarily
                require an understanding of algebraic structures. I happened to like the subject
                and knew of it's applications in cryptography, and casually explored cool cryptography
                techniques, visual cryptography caught my eye in particular (no pun intended).
            </p>

            <h1>
                Technical Terms
            </h1>

            <h2>
                Secret
            </h2>

            <p>
                A secret is a piece of information that is meant to be kept hidden from others,
                it may also be referenced as a key in this article.
            </p>

            <h2>
                Secret Sharing
            </h2>

            <p>
                It's a concept in cryptography, where we have split our secret
                token into shares among a group, such that no indivisual person
                alone holds any intelligible information about the secret.
            </p>

            <p>
                In a (2, n) secret sharing scheme, the secret is split into n shares, and any 2 of them can be used to reconstruct the secret. However, any single share alone does not reveal any information about the secret.
            </p>

            <p>
                The implementation below is of a (2, n) secret sharing scheme.
            </p>

            <h1>
                Main Idea
            </h1>

            <p>
                Our secret token in visual cryptography is a secret image, 
                (usually a binary image i.e an image consisting of only black and white pixels, it can be implemented for color (rgba) images too).
            </p>

            <p>
                We split this image into n shares, and for our (2, n) scheme 
                any 2 shares can be used to figure out the original secret.
            </p>

            <p>
                Every pixel in the secret image is split into m subpixels in each share using matrices to determine the color of the pixels. 
            </p>

            <p>
                For a given white pixel in the secret image, we use the column permuatations of the following matrix to determine the color of the subpixels of this white pixel in each share:
            </p>
    
            <Latex expression={`\\begin{bmatrix} 1 & 0 & \\ldots & 0 \\\\ 1 & 0 & \\ldots & 0 \\\\ \\vdots \\\\ 1 & 0 & \\ldots & 0 \\end{bmatrix}`}/>

            <p>It has n rows and m columns, where n is the number of shares and m is the number of subpixels per pixel. </p>

            <p>
                For a given black pixel in the secret image, we use the column permuatations of the following matrix:
            </p>

            <Latex expression={`\\begin{bmatrix} 1 & 0 & \\ldots & 0 \\\\ 0 & 1 & \\ldots & 0 \\\\ \\vdots \\\\ 0 & 0 & \\ldots & 1 \\end{bmatrix}`}/>            

            <p>It also has n rows and m columns. </p>

       
            <h1>
                End product and Source Code
            </h1>

            <iframe src="https://editor.p5js.org/Ayaan-Surkhi/full/WyD_bCoDt"></iframe>

            <p>
                What we see above is our secret image, and 2 shares we  generated from it. 
                We use these 2 shares to reconstruct the secret image (scroll below in the sketch above to see newly constructed secret image).
                Why it looks a bit faded and larger will be discussed as we discuss the implementation.
            </p>

            <p>
                The code for this can be found at :
                <a href="https://github.com/Ayaan-Surkhi/visual-cryptography" target="_blank"> visual cryptogphy repo </a>
                or the
                <a href="https://editor.p5js.org/Ayaan-Surkhi/sketches/WyD_bCoDt"> p5js sketch</a>
            </p>

            <h1>
                Implementation
            </h1>

            <p>
                Out implementation can be broken into a couple main parts:
            </p>

            <p>1. Splitting the secret into n shares</p>
            <p>2. Imposing two shares to figure the secret out</p>

            <h1>
                Importing the secret image
            </h1>

            <CodeBlock code={first} language="javascript" filename="sketch.js" />

            <p>
                We will be storing our secret image inside a 2D array of dimensions equivalent to the dimensions of our secret images height and width, where each element of the array is either 0 or 1, representing a white or black pixel respectively.
            </p>

            <p>
                <a href="https://p5js.org/reference/p5/loadPixels/" target="_blank">loadPixels()</a> is a function in p5 that loads the current value of each pixel on the canvas into the pixels array.
                Here we go over each pixel in the secret image, and in p5 with each pixel we have its associated red, green, blue and alpha values stored in the pixels array.
            </p>

            <p>
                To know more about how the pixels array works, you can check out this tutorial: 
                <a href="https://www.youtube.com/watch?v=nMUMZ5YRxHI" target="_blank"> Pixel Array (Coding Train)</a>
            </p>

            <p>
                We take the average of the red, green and blue values to determine the brightness of the pixel, and if it is less than 128 we consider it a black pixel and store 1 in our secretGrid array, otherwise we store 0 for a white pixel.
            </p>

            <h1>
                Generating the shares
            </h1>

            <p>
                Before looking at the code, we need to understand how a share is structured.
            </p>

            <p>
                Conceptualy an indivisual share in the shares array is a matrix structured such that
                for each (i, j) pixel in the secret image, we store m subpixels for it in each share.
            </p>

            <p>
                Implementation wise this corresponds to each share being stored as a 2D array with with dimensions H rows and (W * m) columns.
            </p>

            <p> 
                What this means is that the height of each share is the same as the height of the secret image, but the width of each share is m times the width of the secret image, as for each pixel in the secret image we have m subpixels in each share.
            </p>

            <CodeBlock code={second} language="javascript" filename="shares.js" />

            <p>
                To handle permuations of matrix we add a helper function shuffleArray()
            </p>

            <CodeBlock code={third} language="javascript" filename="shares.js" />

            <h2>
                Handling each pixel
            </h2>

            <CodeBlock code={fourth} language="javascript" filename="shares.js" />
            <p>
                Continuing from the earlier code block for genShares(), 
                we first create a baseRow array of length m, which is a particular row of the white pixel matrix.
                We also create an array colPerm of length m, which contains the column indices [0, 1, ..., m - 1] for shuffling columns of the n x m basis matrix (for black pixels).
            </p> 

            <CodeBlock code={fifth} language="javascript" filename="shares.js" />

            <p>
                Continuing inside genShares(), we go over each pixel in the secret image.
                If it is white then we shuffle the baseRow array and assign it to the corresponding row in each share.
                The column entry [c*m + k] in the share corresponds to the k-th subpixel of column c in the secret image (It is one of m subpixels of pixel ar row r and column c in the secret image).
            </p>

            <CodeBlock code={sixth} language="javascript" filename="shares.js" />
            <p>
                For a black pixel, we shuffle the colPerm array and assign the corresponding row of the basis matrix to each share.
            </p>

            <h1>
                Stacking two shares
            </h1>

            <CodeBlock code={seventh} language="javascript" filename="impose.js" />
            <p>
                The key idea to figure the secret out is to go over correspoding pixels in the two shares and perform XOR operation on them, if either of the pixels is black(1) then the resulting pixel will be black(), otherwise it will be white(0).
            </p>

            <h1>
                Putting it all together
            </h1>

            <CodeBlock code={eighth} language="javascript" filename="impose.js" />
            <p>
                gridToImage() is a helper function that goes over the grid (share or decoded secret)
                and converts is such that we see it as a black and white image on the canvas.
            </p>

            <CodeBlock code={ninth} language="javascript" filename="sketch.js" />
            <p>
                We wrap up setup() by displaying the secret image, generating the shares and displaying them, and finally imposing two shares to then display the secret.
            </p>

            <h1>
                Why the reconstructed secret looks faded and larger
            </h1>

            <p>
                It looks larger because each pixel in the secret image is split into m subpixels in each share, so when we impose two shares we are effectively seeing m times the width of the secret image. 
            </p>

            <p>
                Our approach had m subpixels for each pixel in the secret image, and when we used XOR we ended up getting a difference in density between the two shares rather than pure 0(white) and 1 blocks(black).
            </p>

            <h1>
                Final Thoughts
            </h1>

            <p>
                It was really fun writing about visual cryptography, future improvements I'd like to try our colored images, and a (k, n) scheme where k is greater than 2.
            </p>

            <p>
                This technique is a one-time pad encryption (it requires m to be atleast as large as n),
                meaning one share can never decrypt the secret, and it is information-theoretically secure.
            </p>

            <p>
                I hope this was a fun read, if there are any suggestions or improvements to be made to this article or the blogs in general, 
                <Link href='/contact'> let me know! </Link>
            </p>

            <h1>
                References
            </h1>

            <p>
                <a href="https://rajatvikramsingh.github.io/media/VisualCryptography.pdf#:~:text=%2C%20m%7D%202.%20If%20P%20is%20a,2%20out%20of%20N%20Visual%20Sharing%20Scheme." target="_blank">
                    Visual Cryptography - Study and Implementation
                </a>

                <br></br>
                <a href="https://en.wikipedia.org/wiki/Visual_cryptography" target="_blank">
                    Visual Cryptography - Wikipedia
                </a>
                <br></br>

                <a href="https://www.youtube.com/watch?v=nMUMZ5YRxHI" target="_blank">
                    Pixels Array - Coding Train
                </a>
            </p>
        </div>


        <div className={styles.tags} aria-label="Tags">
          {blog.tags.map((tag) => <span className={styles.tag} key={tag}>#{tag}</span>)}
        </div>
      </article>
    </main>
  );
}

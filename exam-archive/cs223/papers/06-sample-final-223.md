# CS223 | Sample Final (Term 223)

Course: CS223  
Source: docs/academics/math/cs223/exams/06-sample-final-223/sample-final-223.html

## Paper

CS223 // Sample Final Exam // Summer 223

### Sample Final (Term 223)

 A full sample final from the summer term: systems, rank, unitary and inverse matrices, four determinant techniques, column space membership, eigen-decomposition and projections.

- Chapters 1 to 6

- 2 hours

- 37 of 40 points

- Q6(c) omitted

- 37 points total

 Question 6(c), a least-squares problem worth 3 points, is left out: the source file is missing the matrix A and vector b it refers to.

 ____ 0/0

 0 / 23 parts marked
 Score 0 / 37 Time left 120:00

### Question 1: Linear equations
 6 PTS

 i
 Solve the system. $\begin{cases}x + y + z = 6 \\ x + 2y + 3z = 14
              \\ x + 4y + 7z = 30\end{cases}$
 3 pts

The solution with z = 0, as (x, y, z)
 ____ [answer: -2,8,0]

Direction vector of the solution line
 ____ [answer: 1,-2,1]

 Fractions, decimals, sqrt(…) and lists separated by commas all work.

Worked solution

-   $R_2 \leftarrow R_2 - R_1$ :  $(0, 1, 2 \mid 8)$ .  $R_3 \leftarrow
                R_3 - R_1$ :  $(0, 3, 6 \mid 24)$ .  $R_3 \leftarrow R_3 - 3R_2$ : a zero row.

-  RREF:  $\left[\begin{array}{ccc|c}1 & 0 & -1 & -2 \\ 0 & 1 & 2 &
                8 \\ 0 & 0 & 0 & 0\end{array}\right]$

-  $z$  is free:  $x = -2 + z$ ,  $y = 8 - 2z$ .

 Answer:  $(x, y, z) = (-2, 8, 0) + z(1, -2, 1)$

 Note on the original key: The answer table on the paper has a single box for each of x, y, z, but the system is consistent with a free variable, so it has infinitely many solutions.

 ii
 Solve the system. $\begin{cases}x_1 - 2x_2 + x_3 - 4x_4 = 1 \\ x_1
              + 3x_2 + 7x_3 + 2x_4 = 2 \\ x_1 - 12x_2 - 11x_3 - 16x_4 =
              5\end{cases}$
 3 pts

( ) A unique solution

( ) Infinitely many solutions

(x) No solution

Worked solution

-   $R_2 \leftarrow R_2 - R_1$ :  $(0, 5, 6, 6 \mid 1)$ .  $R_3
                \leftarrow R_3 - R_1$ :  $(0, -10, -12, -12 \mid 4)$ .

-   $R_3 \leftarrow R_3 + 2R_2$ :  $(0, 0, 0, 0 \mid 6)$ , which reads  $0 = 6$ .

 Answer: Inconsistent: no solution.

  [answer: 2]

### Question 2: Matrix algebra
 6 PTS

 a
 Find the rank and the nullity of  $A = \begin{bmatrix}1 & -2 & -1 &
              4 \\ 2 & -4 & 3 & 5 \\ -1 & 2 & 6 & -7\end{bmatrix}$ .
 1 pt

rank A
 ____ [answer: 2]

nullity A
 ____ [answer: 2]

 Fractions, decimals, sqrt(…) and lists separated by commas all work.

Worked solution

-   $R_2 \leftarrow R_2 - 2R_1$ :  $(0, 0, 5, -3)$ .  $R_3 \leftarrow
                R_3 + R_1$ :  $(0, 0, 5, -3)$ .  $R_3 \leftarrow R_3 - R_2$ : zero row.

-  Pivots in columns 1 and 3: rank 2, and nullity  $= 4 - 2 = 2$ .

Answer: rank 2, nullity 2

 b
 Show that  $A = \tfrac15\begin{bmatrix}-1+2i & -4-2i \\ 2-4i &
              -2-i\end{bmatrix}$  is unitary ( $i^2 = -1$ ).
 1 pt

(x) Yes, A is unitary

( ) No, A is not unitary

Worked solution

-  For a complex matrix, unitary means  $A^{H}A = I$  with  $A^H =
                \overline{A}^{\,T}$  (the conjugate transpose).

-  Column 1 has squared length  $\tfrac{1}{25}(|{-1+2i}|^2 +
                |2-4i|^2) = \tfrac{5 + 20}{25} = 1$ , and so does column 2.

-  Their Hermitian inner product is  $\tfrac{1}{25}\left[(-1-2i)(-4-2i) + (2+4i)(-2-i)\right] =
                \tfrac{1}{25}\left[(0 + 10i) + (0 - 10i)\right] = 0$ .

Answer: Yes:  $A^HA = I$ .

 Note on the original key: The hint on the paper says  $U^TU = I$ . With complex entries you need the conjugate transpose: the plain  $A^TA$  here has diagonal  $\tfrac{(1-2i)^2}{5}$  and  $\tfrac{(2+i)^2}{5}$ , not 1.

  [answer: 0]

 c
 Are  $A = \begin{bmatrix}1 & 0 & 1 \\ 1 & 1 & 2 \\ 0 & 1 &
              1\end{bmatrix}$  and  $B = \begin{bmatrix}0 & 1 & -1 \\ 1 & 0 & 1 \\
              1 & 2 & 1\end{bmatrix}$  inverses of each other?
 2 pts

( ) Yes

(x) No

Worked solution

-   $AB = \begin{bmatrix}1 & 3 & 0 \\ 3 & 5 & 2 \\ 2 & 2 &
                2\end{bmatrix} \neq I$ .

-  In fact  $\det A = 0$  (column 3 = column 1 + column 2), so  $A$  has no inverse at all.

Answer: No.

  [answer: 1]

 d
 Find the inverse of  $A = \begin{bmatrix}-8 & 17 & 2 & \tfrac13 &
              -1 \\ 4 & 0 & \tfrac25 & -9 & 4 \\ 0 & 0 & 0 & 0 & 0 \\ -1 & 13 &
              4 & 2 & 2 \\ 2 & -1 & -3 & -5 & 7\end{bmatrix}$  if it exists.
 2 pts

( ) The inverse exists

(x) A has no inverse

Worked solution

-  Row 3 is all zeros, so  $\det A = 0$  (expand along that row).

- A matrix with zero determinant is not invertible.

Answer: No inverse.

  [answer: 1]

### Question 3: Determinants
 7 PTS

 a
 Find  $\det A$  using elementary row operations,  $A =
              \begin{bmatrix}2 & 3 & 4 \\ 5 & 6 & 7 \\ 8 & 9 & 1\end{bmatrix}$ .
 1 pt

det A
 ____ [answer: 27]

 Fractions, decimals, sqrt(…) and lists separated by commas all work.

Worked solution

-   $R_2 \leftarrow R_2 - \tfrac52R_1$ :  $(0, -\tfrac32, -3)$ .  $R_3
                \leftarrow R_3 - 4R_1$ :  $(0, -3, -15)$ .

-   $R_3 \leftarrow R_3 - 2R_2$ :  $(0, 0, -9)$ . Replacements keep the determinant.

-  $\det A = 2 \cdot (-\tfrac32)(-9) = 27$ .

Answer:  $\det A = 27$

 b
 Find  $\det B$  by making the boxed entry  $b_{23} = 1$  a pivot for its column,  $B = \begin{bmatrix}5 & 4 & 2 & 1 \\ 2 & 3 & \boxed{1}
              & -2 \\ -5 & -7 & -3 & 9 \\ 1 & -2 & -1 & 4\end{bmatrix}$ .
 2 pts

det B
 ____ [answer: 38]

 Fractions, decimals, sqrt(…) and lists separated by commas all work.

Worked solution

-  Clear column 3 with  $R_1 \leftarrow R_1 - 2R_2$ ,  $R_3 \leftarrow
                R_3 + 3R_2$ ,  $R_4 \leftarrow R_4 + R_2$  (determinant unchanged): $\begin{bmatrix}1 & -2 & 0 & 5 \\ 2 & 3 & 1 & -2 \\
                1 & 2 & 0 & 3 \\ 3 & 1 & 0 & 2\end{bmatrix}$

-  Expand along column 3:  $\det B = (-1)^{2+3}\cdot
                1\cdot\begin{vmatrix}1 & -2 & 5 \\ 1 & 2 & 3 \\ 3 & 1 &
                2\end{vmatrix}$ .

-  The minor is  $1(4 - 3) + 2(2 - 9) + 5(1 - 6) = 1 - 14 - 25 =
                -38$ , so  $\det B = 38$ .

Answer:  $\det B = 38$

 c
 Find  $\det C$ ,  $C = \begin{bmatrix}3 & 2 & 4 & 5 & 7 \\ 8 & 9 & 7
              & 5 & 6 \\ 2 & 3 & 1 & 0 & 1 \\ 5 & 4 & 3 & 2 & 1 \\ 1 & 2 & 3 & 4
              & 5\end{bmatrix}$ , using  $\det D = -54$  for  $D = \begin{bmatrix}1
              & 2 & 3 & 4 & 5 \\ 5 & 4 & 3 & 2 & 1 \\ 3 & 2 & 4 & 5 & 7 \\ 8 & 9
              & 7 & 5 & 6 \\ 2 & 3 & 1 & 0 & 1\end{bmatrix}$ .
 2 pts

det C (from the given det D)
 ____ [answer: 54|-54]

 Fractions, decimals, sqrt(…) and lists separated by commas all work.

Worked solution

-  The rows of  $C$  are rows 3, 4, 5, 2, 1 of  $D$ , so  $C = PD$  for a permutation matrix  $P$ , and  $\det C = \det P\cdot\det D$ .

-  The permutation  $(3, 4, 5, 2, 1)$  splits into the cycles  $(1\,3\,5)(2\,4)$ : an even 3-cycle times one swap, so it is odd and  $\det P = -1$ .

-  $\det C = -\det D = -(-54) = 54$ .

 Answer:  $\det C = -\det D = 54$  (using the given value)

 Note on the original key: Computing  $D$  directly gives  $\det D = +54$ , so the printed value has a sign slip. With the true value,  $\det C = -54$ . Both answers are accepted here; the row-permutation argument is what the question tests.

 d
 Find  $\det U$ ,  $U = \begin{bmatrix}2 & 3 & 4 & 7 & 8 \\ -1 & 5 & 3
              & 2 & 1 \\ 0 & 0 & 2 & 1 & 5 \\ 0 & 0 & 3 & -1 & 4 \\ 0 & 0 & 5 &
              2 & 6\end{bmatrix}$ .
 2 pts

det U
 ____ [answer: 377]

 Fractions, decimals, sqrt(…) and lists separated by commas all work.

Worked solution

-   $U$  is block upper triangular: a  $2\times2$  block on top-left and a  $3\times3$  block on bottom-right, zeros below.

-   $\begin{vmatrix}2 & 3 \\ -1 & 5\end{vmatrix} = 10 + 3 = 13$ .

-   $\begin{vmatrix}2 & 1 & 5 \\ 3 & -1 & 4 \\ 5 & 2 &
                6\end{vmatrix} = 2(-6 - 8) - 1(18 - 20) + 5(6 + 5) = -28 + 2 +
                55 = 29$ .

-  $\det U = 13 \cdot 29 = 377$ .

Answer:  $\det U = 377$

### Question 4: Vector spaces
 7 PTS

 a-i
 Is  $\mathbf v = \begin{bmatrix}-2 \\ 10\end{bmatrix}$  in  $\operatorname{Col}A$  for  $A = \begin{bmatrix}1 & 3 \\ 4 &
              -6\end{bmatrix}$ ? If so, give the combination of columns.
 0.5 pts

Coefficients (c₁, c₂)
 ____ [answer: 1,-1]

 Fractions, decimals, sqrt(…) and lists separated by commas all work.

Worked solution

-  Solve  $c_1 + 3c_2 = -2$ ,  $4c_1 - 6c_2 = 10$ :  $c_1 = 1$ ,  $c_2 =
                -1$ .

 Answer: Yes:  $\mathbf v = \mathbf a_1 - \mathbf
              a_2$

 a-ii
 Is  $\mathbf v = \begin{bmatrix}-1 \\ 0 \\ 2\end{bmatrix}$  in  $\operatorname{Col}A$  for  $A = \begin{bmatrix}1 & 1 & 2 \\ 1 & 0 &
              1 \\ 2 & 1 & 3\end{bmatrix}$ ?
 0.5 pts

( ) Yes

(x) No

Worked solution

-  Column 3 = column 1 + column 2, so Col  $A$  is a plane. Reduce  $[A \mid \mathbf v]$ :

-   $R_2 - R_1$ :  $(0, -1, -1 \mid 1)$ ;  $R_3 - 2R_1$ :  $(0, -1, -1
                \mid 4)$ ; subtract:  $(0, 0, 0 \mid 3)$ , inconsistent.

Answer: No.

  [answer: 1]

 a-iii
 Is  $\mathbf v = \begin{bmatrix}5 \\ 1 \\ -1\end{bmatrix}$  in  $\operatorname{Col}A$  for  $A = \begin{bmatrix}1 & -1 & 1 \\ 9 & 3
              & 1 \\ 1 & 1 & 1\end{bmatrix}$ ? If so, give the combination.
 1 pt

Coefficients (c₁, c₂, c₃)
 ____ [answer: 1,-3,1]

 Fractions, decimals, sqrt(…) and lists separated by commas all work.

Worked solution

-   $\det A = 16 \neq 0$ , so every  $\mathbf v$  is in Col  $A$ ; solving gives  $c = (1, -3, 1)$ .

-  Check:  $(1 + 3 + 1,\ 9 - 9 + 1,\ 1 - 3 + 1) = (5, 1, -1)$ .

 Answer: Yes:  $\mathbf v = \mathbf a_1 - 3\mathbf
              a_2 + \mathbf a_3$

 b
 For  $A = \begin{bmatrix}1 & -1 & 3 \\ 5 & -4 & -4 \\ 7 & -6 &
              2\end{bmatrix}$  find a basis of  $\operatorname{Nul}A$ , the nullity, a basis of  $\operatorname{Col}A$  and the rank.
 3 pts

Null space basis vector
 ____ [answer: 16,19,1]

nullity A
 ____ [answer: 1]

rank A
 ____ [answer: 2]

 Fractions, decimals, sqrt(…) and lists separated by commas all work.

Worked solution

-  RREF:  $\begin{bmatrix}1 & 0 & -16 \\ 0 & 1 & -19 \\ 0 & 0 &
                0\end{bmatrix}$

-   $x_1 = 16x_3$ ,  $x_2 = 19x_3$ :  $\operatorname{Nul}A =
                \operatorname{Span}\{(16, 19, 1)\}$ , nullity 1.

-  Pivot columns 1 and 2 of  $A$ :  $\operatorname{Col}A$  basis  $\{(1,
                5, 7), (-1, -4, -6)\}$ , rank 2.

 Answer: Nul basis (16, 19, 1); nullity 1; Col basis = columns 1 and 2; rank 2

 c
  $\operatorname{Col}A$  has basis  $\left\{(2, -3, 1, 8, 7),\ (-3, 2,
              1, -9, 6)\right\}$  and  $\operatorname{Nul}A$  has a basis of exactly 2 vectors. How many columns does  $A$  have?
 1 pt

Number of columns
 ____ [answer: 4]

 Fractions, decimals, sqrt(…) and lists separated by commas all work.

Worked solution

- rank  $= \dim\operatorname{Col}A = 2$  and nullity  $= 2$ .

- Rank theorem:  $n = \text{rank} + \text{nullity} = 4$ .

Answer: 4 columns

 d
  $A$  is  $4\times5$  with nullity 3. What is the rank of  $A$ ?
 1 pt

rank A
 ____ [answer: 2]

 Fractions, decimals, sqrt(…) and lists separated by commas all work.

Worked solution

- rank  $= n -$  nullity  $= 5 - 3 = 2$ .

Answer: rank 2

### Question 5: Eigenvalues and eigenvectors
 8 PTS

 a
 Find the eigenvalues of  $A = \begin{bmatrix}0 & -1 & -1 \\ -1 & 0
              & -1 \\ -1 & -1 & 0\end{bmatrix}$ .
 2 pts

Eigenvalues with repeats (list)
 ____ [answer: -2,1,1]

 Fractions, decimals, sqrt(…) and lists separated by commas all work.

Worked solution

-   $A = I - J$  where  $J$  is the all-ones matrix, whose eigenvalues are  $3, 0, 0$ .

-  So  $A$  has eigenvalues  $1 - 3 = -2$  and  $1 - 0 = 1$  (twice). Expanding  $\det(A - \lambda I) = -(\lambda + 2)(\lambda - 1)^2$  agrees.

 Answer:  $\lambda = -2,\ 1,\ 1$

 b
 Find the eigenvalues of  $A = \begin{bmatrix}1 & 0 & 0 \\ -1 & 2 &
              0 \\ 0 & 1 & 3\end{bmatrix}$ .
 2 pts

Eigenvalues (list)
 ____ [answer: 1,2,3]

 Fractions, decimals, sqrt(…) and lists separated by commas all work.

Worked solution

-  Lower triangular: the eigenvalues are the diagonal entries.

 Answer:  $\lambda = 1,\ 2,\ 3$

 c-i
 Which of  $\mathbf v_1 = \begin{bmatrix}1 \\ 3 \\ -2\end{bmatrix}$ ,  $\mathbf v_2 = \begin{bmatrix}-2 \\ 2 \\ 1\end{bmatrix}$ ,  $\mathbf
              v_3 = \begin{bmatrix}0 \\ 1 \\ -5\end{bmatrix}$  are eigenvectors of  $A = \begin{bmatrix}1 & 3 & 6 \\ 2 & 1 & 4 \\ 1 & 0 &
              3\end{bmatrix}$ ?
 1 pt

( )  $\mathbf v_1$  only

( )  $\mathbf v_2$  only

( )  $\mathbf v_1$  and  $\mathbf v_3$

(x) None of them

Worked solution

-   $A\mathbf v_1 = (-2, -3, -5)$ ,  $A\mathbf v_2 = (10, 2, 1)$ ,  $A\mathbf v_3 = (-27, -19, -15)$ .

-  None of these is a scalar multiple of the vector it came from. (The eigenvalues of  $A$  are  $1$  and  $2 \pm \sqrt{13}$ .)

Answer: None of them.

  [answer: 3]

 c-ii
 Is  $A = \begin{bmatrix}1 & 4 \\ 2 & 3\end{bmatrix}$  diagonalizable? If yes, find  $P$  and  $D$  with  $A = PDP^{-1}$ .
 1 pt

(x) Yes

( ) No

Worked solution

-   $\lambda^2 - 4\lambda - 5 = (\lambda - 5)(\lambda + 1)$ : distinct eigenvalues  $-1, 5$ .

-  $\lambda = -1$ :  $(-2, 1)$ .  $\lambda = 5$ :  $(1, 1)$ .

 Answer: Yes:  $P = \begin{bmatrix}-2 & 1 \\ 1 &
              1\end{bmatrix},\ D = \begin{bmatrix}-1 & 0 \\ 0 & 5\end{bmatrix}$

  [answer: 0]

 d
  $A = \begin{bmatrix}-4 & 5 \\ 5 & -4\end{bmatrix}$  has eigenvectors  $\mathbf u_1 = (1, 1)$  with  $\lambda_1 = 1$  and  $\mathbf u_2 = (1, -1)$  with  $\lambda_2 = -9$ . Find  $A^{10}$ .
 2 pts

Entries of A¹⁰, row by row
 ____ [answer: 1743392201,-1743392200,-1743392200,1743392201]

 Fractions, decimals, sqrt(…) and lists separated by commas all work.

Worked solution

-   $A^{10} = SD^{10}S^{-1}$  with  $S = \begin{bmatrix}1 & 1 \\ 1 &
                -1\end{bmatrix}$ ,  $S^{-1} = \tfrac12\begin{bmatrix}1 & 1 \\ 1 &
                -1\end{bmatrix}$ ,  $D^{10} = \operatorname{diag}(1, 9^{10})$ .

-   $A^{10} = \tfrac12\begin{bmatrix}1+9^{10} & 1-9^{10} \\ 1-9^{10}
                & 1+9^{10}\end{bmatrix}$  and  $9^{10} = 3\,486\,784\,401$ .

 Answer:  $A^{10} = \begin{bmatrix}1743392201 &
              -1743392200 \\ -1743392200 & 1743392201\end{bmatrix}$

### Question 6: Orthogonality
 3 PTS

 Let  $\mathbf u = \begin{bmatrix}1 \\ 1 \\ 1\end{bmatrix}$ ,  $\mathbf v
          = \begin{bmatrix}2 \\ 1 \\ 1\end{bmatrix}$ ,  $\mathbf w =
          \begin{bmatrix}-1 \\ 2 \\ -2\end{bmatrix}$ .

 a
 Find  $\operatorname{proj}_{\mathbf u}\mathbf v$ .
 1.5 pts

proj_u v
 ____ [answer: 4/3,4/3,4/3]

 Fractions, decimals, sqrt(…) and lists separated by commas all work.

Worked solution

-   $\dfrac{\mathbf v\cdot\mathbf u}{\mathbf u\cdot\mathbf u}\mathbf
                u = \tfrac43(1, 1, 1)$ .

 Answer:  $\left(\tfrac43, \tfrac43,
              \tfrac43\right)$

 b
 Let  $\mathbf z = \mathbf v - \operatorname{proj}_{\mathbf
              u}\mathbf v$  (perpendicular to  $\mathbf u$ ). Find the projection of  $\mathbf w$  onto  $\operatorname{Span}\{\mathbf u, \mathbf z\}$ .
 1.5 pts

Projection of w
 ____ [answer: -1,0,0]

 Fractions, decimals, sqrt(…) and lists separated by commas all work.

Worked solution

-   $\mathbf z = (\tfrac23, -\tfrac13, -\tfrac13)$ , orthogonal to  $\mathbf u$ .

-   $\dfrac{\mathbf w\cdot\mathbf u}{\mathbf u\cdot\mathbf u} =
                -\tfrac13$  and  $\dfrac{\mathbf w\cdot\mathbf z}{\mathbf
                z\cdot\mathbf z} = \dfrac{-2/3}{2/3} = -1$ .

-   $\hat{\mathbf w} = -\tfrac13(1, 1, 1) - (\tfrac23, -\tfrac13,
                -\tfrac13) = (-1, 0, 0)$ .

Answer:  $(-1, 0, 0)$

### Result: 0 / 37 (0%)

 Every part is marked. Auto-checked parts count what you typed; written parts count your own marks. Use Reset to try again.

# CS223 | Final Practice Paper

Course: CS223  
Source: docs/academics/math/cs223/exams/07-final-practice-paper/final-practice-paper.html

## Paper

CS223 // Final Exam Practice Paper

### Final Practice Paper

 A five-question final covering linear systems, linear transformations, determinants, the fundamental subspaces, eigenvalues and QR. Term not printed on the paper.

- Chapters 1 to 6

- Points mostly not printed: 1 per part

- 21 points total

 ____ 0/0

 0 / 18 parts marked
 Score 0 / 21 Elapsed 00:00

### Question 1
 8 PTS

 1
 Solve the system and check whether it is consistent. $\begin{cases}4x - y + 2z = 0 \\ 2x + y - z = -11 \\
              2x - 2y + z = 3\end{cases}$
 1 pt

x
 ____ [answer: -5/2]

y
 ____ [answer: -2]

z
 ____ [answer: 4]

 Fractions, decimals, sqrt(…) and lists separated by commas all work.

Worked solution

-   $R_2 \leftarrow 2R_2 - R_1$ :  $(0, 3, -4 \mid -22)$ .  $R_3
                \leftarrow 2R_3 - R_1$ :  $(0, -3, 0 \mid 6)$ .

-  Row 3 gives  $y = -2$ ; row 2:  $-6 - 4z = -22 \Rightarrow z = 4$ ; row 1:  $4x + 2 + 8 = 0 \Rightarrow x = -\tfrac52$ .

 Answer: Consistent, unique:  $\left(-\tfrac52, -2,
              4\right)$

 2
  $T:\mathbb R^3 \to \mathbb R^2$  is linear with  $T(1, 0, 1) = (1,
              2)$  and  $T(2, 1, 0) = (4, 1)$ . Find  $T(3, 2, 1)$ . Justify.
 1 pt

( )  $(5, 3)$

( )  $(9, 4)$

( )  $(1, 6)$

(x) It cannot be determined from the given information

Worked solution

-  Linearity only fixes  $T$  on  $\operatorname{Span}\{(1,0,1),
                (2,1,0)\}$ . Try  $a(1,0,1) + b(2,1,0) = (3, 2, 1)$ :

-  the third entry forces  $a = 1$ , the second forces  $b = 2$ , but then the first is  $1 + 4 = 5 \neq 3$ .

-   $(3, 2, 1)$  is outside the span, so its image depends on how  $T$  acts on the missing direction.

-   $(5, 3)$  is  $T(3, 1, 1)$ , the sum of the two given images, and  $(9, 4)$  comes from forcing  $a = 1$ ,  $b = 2$  anyway.

 Answer: Not determined:  $(3, 2, 1)$  is not a combination of the two given vectors.

  [answer: 3]

 3
 Solve the homogeneous system by Gauss-Jordan elimination. Are the columns of the coefficient matrix independent? $\begin{cases}x_1 +
              2x_2 - 3x_3 = 0 \\ 2x_1 + 6x_2 - 5x_3 = 0 \\ x_1 - 2x_2 + 7x_3 =
              0\end{cases}$
 1 pt

(x) Only the trivial solution; the columns are independent

( ) Infinitely many solutions; the columns are dependent

( ) No solution

( ) Only the trivial solution; the columns are dependent

Worked solution

-   $R_2 - 2R_1$ :  $(0, 2, 1)$ .  $R_3 - R_1$ :  $(0, -4, 10)$ .  $R_3 +
                2R_2$ :  $(0, 0, 12)$ .

-  Three pivots ( $\det = 24$ ), so the RREF is  $I_3$  and  $\mathbf x
                = \mathbf 0$  is the only solution.

 Answer: Only the trivial solution; the columns are independent.

  [answer: 0]

 4a
  $T:\mathbb R^3 \to \mathbb R^3$  with  $T(\mathbf e_1) = \mathbf e_1
              + 2\mathbf e_2$ ,  $T(\mathbf e_2) = -\mathbf e_2 + 3\mathbf e_3$ ,  $T(\mathbf e_3) = 5\mathbf e_1 - \mathbf e_3$ . Find the standard matrix of  $T$ .
 1 pt

Entries row by row
 ____ [answer: 1,0,5,2,-1,0,0,3,-1]

 Fractions, decimals, sqrt(…) and lists separated by commas all work.

Worked solution

-  The columns are  $T(\mathbf e_1), T(\mathbf e_2), T(\mathbf
                e_3)$ :  $(1, 2, 0)$ ,  $(0, -1, 3)$ ,  $(5, 0, -1)$ .

 Answer:  $A = \begin{bmatrix}1 & 0 & 5 \\ 2 & -1 &
              0 \\ 0 & 3 & -1\end{bmatrix}$

 4b
 Is this transformation one-to-one? Does it map onto  $\mathbb R^3$ ?
 1 pt

(x) One-to-one and onto

( ) One-to-one but not onto

( ) Onto but not one-to-one

( ) Neither

Worked solution

-  $\det A = 1(1 - 0) - 0 + 5(6 - 0) = 31 \neq 0$ .

-  For a square standard matrix, invertible means both one-to-one and onto.

Answer: Both.

  [answer: 0]

 5a
  $T:\mathbb R^4 \to \mathbb R^4$ ,  $T(x, y, z, t) = (x - y + z,\ y +
              z + t,\ 0,\ x + y + 3z + 2t)$ . Find the matrix of  $T$ .
 1 pt

Entries row by row (16 numbers)
 ____ [answer: 1,-1,1,0,0,1,1,1,0,0,0,0,1,1,3,2]

 Fractions, decimals, sqrt(…) and lists separated by commas all work.

Worked solution

-   $T(\mathbf e_1) = (1, 0, 0, 1)$ ,  $T(\mathbf e_2) = (-1, 1, 0,
                1)$ ,  $T(\mathbf e_3) = (1, 1, 0, 3)$ ,  $T(\mathbf e_4) = (0, 1,
                0, 2)$  are the columns.

 Answer:  $A = \begin{bmatrix}1 & -1 & 1 & 0 \\ 0 &
              1 & 1 & 1 \\ 0 & 0 & 0 & 0 \\ 1 & 1 & 3 & 2\end{bmatrix}$

 5b
 Is  $T$  one-to-one? Onto? Is  $A$  invertible?
 2 pts

( ) One-to-one, onto and invertible

( ) One-to-one only

( ) Onto only

(x) Neither one-to-one nor onto; not invertible

Worked solution

-  Row 3 is zero and  $R_4 - R_1 - 2R_2 = 0$ , so rank  $A = 2 < 4$ .

-  Free variables exist (not one-to-one) and not every row has a pivot (not onto).

 Answer: Neither;  $A$  is not invertible.

  [answer: 3]

### Question 2
 5 PTS

 1
 Find the area of the parallelogram formed by  $(2, 3)$  and  $(1,
              4)$ .
 1 pt

Area
 ____ [answer: 5]

 Fractions, decimals, sqrt(…) and lists separated by commas all work.

Worked solution

-  Area  $= \left|\det\begin{bmatrix}2 & 1 \\ 3 &
                4\end{bmatrix}\right| = |8 - 3| = 5$ .

Answer: 5

 2
  $B$  and  $C$  are invertible  $n\times n$  matrices. Simplify  $(-2I +
              C^{-1})C + B(C - B^{-1} + 2B^{-1}C)$ .
 1 pt

(x)  $BC$

( )  $CB$

( )  $I + BC$

( )  $2C + BC$

Worked solution

-  $(-2I + C^{-1})C = -2C + I$ .

-  $B(C - B^{-1} + 2B^{-1}C) = BC - I + 2C$ .

- Sum:  $-2C + I + BC - I + 2C = BC$ .

Answer:  $BC$

  [answer: 0]

 3
  $A = \begin{bmatrix}3 & 0 & 0 \\ -2 & 2 & 0 \\ 7 & 1 &
              -5\end{bmatrix}$ ,  $B = \begin{bmatrix}2 & 1 & 3 \\ 0 & 4 & -1 \\ 0
              & 2 & 0\end{bmatrix}$ . Find  $\det A$ ,  $\det B$  (cofactors),  $\det(AB)$ ,  $\det(2A)$  and  $\det(B^{-1}A^3B^T)$ .
 3 pts

det A
 ____ [answer: -30]

det B
 ____ [answer: 4]

det(AB)
 ____ [answer: -120]

det(2A)
 ____ [answer: -240]

det(B⁻¹A³Bᵀ)
 ____ [answer: -27000]

 Fractions, decimals, sqrt(…) and lists separated by commas all work.

Worked solution

-  $A$  is lower triangular:  $3 \cdot 2 \cdot (-5) = -30$ .

-  Expand  $B$  down column 1:  $2\cdot\begin{vmatrix}4 & -1 \\ 2 &
                0\end{vmatrix} = 2(0 + 2) = 4$ .

-   $\det(AB) = (-30)(4) = -120$ ;  $\det(2A) = 2^3(-30) = -240$ .

-   $\det(B^{-1}A^3B^T) = \tfrac{1}{\det B}(\det A)^3\det B =
                (-30)^3 = -27000$ .

 Answer: −30, 4, −120, −240, −27000

### Question 3
 3 PTS

  $A = \begin{bmatrix}2 & 4 & 6 \\ 1 & 3 & 6 \\ 0 & 2 &
          4\end{bmatrix}$

 1
 Find bases for Col  $A$  and Nul  $A$ .
 1 pt

dim Col A
 ____ [answer: 3]

dim Nul A
 ____ [answer: 0]

 Fractions, decimals, sqrt(…) and lists separated by commas all work.

Worked solution

-   $\det A = 2(12 - 12) - 4(4 - 0) + 6(2 - 0) = -4 \neq 0$ : three pivots.

-  Col  $A = \mathbb R^3$  with the three columns as a basis; Nul  $A
                = \{\mathbf 0\}$  (empty basis).

 Answer: Col basis: the columns of  $A$ ; Nul  $A =
              \{\mathbf 0\}$

 2
 Determine the rank and nullity. Are  $A$  and  $A^T$  invertible?
 1 pt

(x) rank 3, nullity 0; A and Aᵀ invertible

( ) rank 2, nullity 1; neither invertible

( ) rank 3, nullity 0; only A invertible

( ) rank 2, nullity 1; only Aᵀ invertible

Worked solution

-  rank  $3$ , nullity  $3 - 3 = 0$ .  $\det A^T = \det A = -4 \neq 0$ , so both are invertible.

 Answer: rank 3, nullity 0, both invertible

  [answer: 0]

 3
 Is  $\mathbf v = (-2, 1, 0)$  in Nul  $A$ ? Find a vector in Col  $A$ .
 1 pt

( ) Yes

(x) No

Worked solution

-   $A\mathbf v = (-4 + 4,\ -2 + 3,\ 0 + 2) = (0, 1, 2) \neq \mathbf
                0$ , so  $\mathbf v \notin \operatorname{Nul}A$ .

-  Any column works for Col  $A$ , e.g.  $(2, 1, 0)$ ; so does  $A\mathbf v = (0, 1, 2)$ . (Col  $A$  is all of  $\mathbb R^3$ .)

 Answer: No; for example  $(2, 1, 0) \in
              \operatorname{Col}A$ .

  [answer: 1]

### Question 4
 3 PTS

  $A = \begin{bmatrix}5 & 4 & 0 \\ 0 & 3 & 2 \\ 0 & 0 &
          2\end{bmatrix}$

 1a
Compute the eigenvalues of  $A$ .
 1 pt

Eigenvalues (list)
 ____ [answer: 5,3,2]

 Fractions, decimals, sqrt(…) and lists separated by commas all work.

Worked solution

-  Upper triangular: the eigenvalues are the diagonal entries.

Answer: 5, 3, 2

 1b
Is  $A$  diagonalizable?
 1 pt

(x) Yes

( ) No

Worked solution

-  Three distinct eigenvalues for a  $3\times3$  matrix guarantee three independent eigenvectors.

Answer: Yes.

  [answer: 0]

 2
 Find the eigenvector for the largest eigenvalue.
 1 pt

Eigenvector for λ = 5
 ____ [answer: 1,0,0]

 Fractions, decimals, sqrt(…) and lists separated by commas all work.

Worked solution

-   $A - 5I = \begin{bmatrix}0 & 4 & 0 \\ 0 & -2 & 2 \\ 0 & 0 &
                -3\end{bmatrix}$  forces  $x_3 = 0$  and  $x_2 = 0$ , leaving  $x_1$  free.

Answer:  $(1, 0, 0)$

### Question 5
 2 PTS

  $A = \begin{bmatrix}1 & 1 \\ 1 & -1 \\ 0 & 1\end{bmatrix}$

 1
 Use Gram-Schmidt to compute an orthogonal basis for Col  $A$ .
 1 pt

v₁
 ____ [answer: 1,1,0]

v₂
 ____ [answer: 1,-1,1]

 Fractions, decimals, sqrt(…) and lists separated by commas all work.

Worked solution

-  $\mathbf v_1 = \mathbf x_1 = (1, 1, 0)$ .

-   $\mathbf x_2\cdot\mathbf v_1 = 1 - 1 + 0 = 0$ , so  $\mathbf v_2 =
                \mathbf x_2 = (1, -1, 1)$  already.

 Answer:  $\{(1, 1, 0),\ (1, -1, 1)\}$

 2
 Compute orthonormal bases and find  $Q$  and  $R$ .
 1 pt

R₁₁, R₁₂, R₂₂
 ____ [answer: sqrt(2),0,sqrt(3)]

 Fractions, decimals, sqrt(…) and lists separated by commas all work.

Worked solution

-  Normalize:  $\mathbf q_1 = \tfrac{1}{\sqrt2}(1, 1, 0)$ ,  $\mathbf
                q_2 = \tfrac{1}{\sqrt3}(1, -1, 1)$ .

-   $R = Q^TA$ :  $R_{11} = \mathbf q_1\cdot\mathbf x_1 = \sqrt2$ ,  $R_{12} = \mathbf q_1\cdot\mathbf x_2 = 0$ ,  $R_{22} = \mathbf
                q_2\cdot\mathbf x_2 = \sqrt3$ .

 Answer:  $Q = \begin{bmatrix}\tfrac{1}{\sqrt2} &
              \tfrac{1}{\sqrt3} \\ \tfrac{1}{\sqrt2} & -\tfrac{1}{\sqrt3} \\ 0 &
              \tfrac{1}{\sqrt3}\end{bmatrix},\ R = \begin{bmatrix}\sqrt2 & 0 \\
              0 & \sqrt3\end{bmatrix}$

### Result: 0 / 21 (0%)

 Every part is marked. Auto-checked parts count what you typed; written parts count your own marks. Use Reset to try again.

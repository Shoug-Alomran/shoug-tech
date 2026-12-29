"""The CS210 past papers added on 2026-12-29: one source for the exam pages, annotated slides and slide breakdowns.

Text is plain: `code`, **bold**, ```code blocks```, blank lines between paragraphs; a paragraph starting with "<" is HTML.
at = (deck number, slide, "breakdown folder#section" or ""). desc = the figure in words, for screen readers, the review
page and the mock exam builder. dup = same question in two papers: the slides show it once and name both.
"""
import re

from se411_annotated.kit import e, inline, plain, table  # noqa: F401


# ------------------------------------------------------------ markup and figures
def blocks(s):
    out = []
    for i, chunk in enumerate(re.split(r"```\n?(.*?)\n?```", s, flags=re.S)):
        if i % 2:
            out.append("<pre><code>%s</code></pre>" % e(chunk.strip("\n")))
            continue
        for p in re.split(r"\n\s*\n", chunk):
            p = p.strip()
            if p:
                out.append(p if p.startswith("<") else "<p>%s</p>" % inline(p).replace("\n", "<br>"))
    return "".join(out)


def bst(*keys):
    """Insert the keys into an empty BST: (key, left, right) tuples."""
    def put(t, k):
        if t is None:
            return (k, None, None)
        return (t[0], put(t[1], k), t[2]) if k < t[0] else (t[0], t[1], put(t[2], k))
    t = None
    for k in keys:
        t = put(t, k)
    return t


def words(t):
    """'40 has children 20 and 60; 20 has left child 10'"""
    out, level = [], [t]
    while level:
        for k, a, b in level:
            if a and b:
                out.append("%s has children %s and %s" % (k, a[0], b[0]))
            elif a or b:
                out.append("%s has %s child %s" % (k, "left" if a else "right", (a or b)[0]))
        level = [c for n in level for c in n[1:] if c]
    return "; ".join(out)


def picture(nodes, lines, label, w, h, r=16):
    """nodes = {name: (x, y)}, lines = [(a, b)] -> inline SVG that follows the text colour."""
    out = ['<svg class="fig" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="%s" viewBox="0 0 %d %d" width="%d" height="%d" '
           'style="display:block;max-width:100%%;height:auto;margin:10px 0" fill="none" stroke="currentColor" stroke-width="1.6">' % (e(label), w, h, w, h)]
    for a, b in lines:
        (x1, y1), (x2, y2) = nodes[a], nodes[b]
        d = ((x2 - x1) ** 2 + (y2 - y1) ** 2) ** 0.5
        dx, dy = (x2 - x1) / d * r, (y2 - y1) / d * r
        out.append('<line x1="%.1f" y1="%.1f" x2="%.1f" y2="%.1f"/>' % (x1 + dx, y1 + dy, x2 - dx, y2 - dy))
    for name, (x, y) in nodes.items():
        out.append('<circle cx="%d" cy="%d" r="%d"/><text x="%d" y="%d" text-anchor="middle" font-size="14" font-weight="600" '
                   'font-family="Inter, system-ui, sans-serif" fill="currentColor" stroke="none">%s</text>' % (x, y, r, x, y + 5, name))
    return "".join(out) + "</svg>"


def tree(t):
    pos, lines, i = {}, [], 0

    def walk(n, d):
        nonlocal i
        if n is None:
            return
        walk(n[1], d + 1)
        pos[n[0]] = (22 + 36 * i, 20 + 50 * d)
        i += 1
        walk(n[2], d + 1)
        lines.extend((n[0], c[0]) for c in n[1:] if c)
    walk(t, 0)
    return picture(pos, lines, "Tree: " + words(t), 8 + 36 * i, 40 + max(y for _, y in pos.values()))


def slots(head, cells):
    return table([str(h) for h in head], [[str(c) for c in cells]])


def shown(it):
    """The page already shows what desc says: as a figure, or as the code of a pick question."""
    return bool(it.get("fig") or (it["type"] == "mcq" and it["code"]))


# ------------------------------------------------------------ question makers
def M(q, opts, a, why, at, t=None, code="", dup="", desc=""):
    x = {"type": "mcq", "q": q, "opts": opts, "a": "ABCD".index(a), "why": why, "at": at, "code": code, "dup": dup, "desc": desc}
    if t:
        x.update(fig=tree(t), desc="Tree: " + words(t) + ".")
    return x


def W(q, pts, groups, model, at, code="", desc="", type="short", start="", how="", fig=""):
    return {"type": type, "q": q, "pts": pts, "groups": groups, "model": model, "at": at, "code": code, "desc": desc, "start": start,
            "how": how, "fig": fig, "brief": True}


def C(*a, **k):
    return W(*a, type="code", **k)


def part(title, items, each=None):
    for it in items:
        if each is not None:
            it["pts"] = each
    return {"title": title, "items": items}


END = r"[^\w\n]*(?:\n|$)"
BIG_ON = r"re:o\s*\(\s*n\s*\)"

# ------------------------------------------------------------ Quiz 2 (261), 28 October 2026
T7 = bst(40, 20, 60, 10, 30, 50, 70)
SMALL = bst(30, 20, 40, 10)


def quiz261():
    trees = [bst(10, 20, 30), bst(30, 20, 40, 10, 25), (30, (20, (10, None, None), (35, None, None)), (40, None, None)), bst(30, 20, 10)]
    valid = M("Which of the following trees is a valid AVL tree?", [words(t)[0].upper() + words(t)[1:] for t in trees], "B",
              "Every node's two subtree heights differ by at most 1, and the keys are in BST order. The two chains have a balance factor of ±2 at the top. In the other full tree, 35 sits in the left subtree of 30, so it isn't even a BST.", (11, 3, "03#avl-tree-properties"))
    valid["optfigs"] = [tree(t) for t in trees]
    return [part("Quiz questions", [
        M("Which ordered rotations rebalance the illustrated tree?", ["Right at 30 only", "Right at 10, then left at 30", "Left at 30 only", "Left at 10, then right at 30"], "D",
          "30 is left-heavy and its left child 10 is right-heavy: the LR case. Rotate left at 10 to make a straight line, then right at 30. 20 becomes the root.", (11, 13, "03#tree-rotations"), t=bst(30, 10, 20)),
        M("Starting with an empty AVL tree, insert the following keys in order: **40, 20, 10, 30, 1, 2**. After all necessary rotations are performed, what will be the root of the AVL tree?", ["20", "10", "40", "30"], "A",
          "Inserting 10 makes 40 unbalanced (LL), so a right rotation puts 20 at the root. Inserting 2 makes 10 unbalanced (LR), and that double rotation only changes the left subtree, where 2 replaces 10. The root stays 20.", (11, 7, "03#insertion-in-avl-trees")),
        M("What will be the root after fixing the following imbalance AVL?", ["70", "80", "90", "Depends on the tree"], "B",
          "Both links go right (RR), so one left rotation at 70 is enough. The middle key, 80, moves up to the root.", (11, 12, "03#tree-rotations"), t=bst(70, 80, 90)),
        valid,
        M("In the BST below, if node 20 is deleted, which node takes its place?", ["40", "None", "10", "30"], "C",
          "20 has one child, so its parent 30 links straight to that child, 10.", (10, 23, "06#deletion"), t=SMALL),
        M("Search for key 65 in the illustrated BST. Which sequence of nodes is examined?", ["50 → 70 → 60 → 80", "50 → 30 → 40", "50 → 70 → 80", "50 → 70 → 60"], "D",
          "65 > 50 go right, 65 < 70 go left, 65 > 60 go right, and that link is null. The search stops there. It never moves sideways to 80.", (10, 4, "06#operations"), t=bst(50, 30, 70, 20, 40, 60, 80)),
        M("Delete key 20 using its inorder predecessor. Which key replaces 20, and which key becomes its right child?", ["(10, 40)", "(10, 30)", "(40, 30)", "(30, 10)"], "B",
          "The inorder predecessor is the largest key in the left subtree, which is 10. It takes 20's place, and 30 stays as the right child. (30, 10) is what you get if you use the successor by mistake.", (10, 24, "06#deletion"), t=T7),
        M("Consider the given valid AVL tree. If node 70 is deleted, what rotation is required to rebalance the tree, and what is the resulting tree layout?", ["Single Left Rotation around 20; root becomes 50", "Right-Left (RL) Double Rotation around 50; root becomes 30", "Left-Right (LR) Double Rotation around 50; root becomes 35", "Single Right Rotation around 50; root becomes 20"], "C",
          "Without 70, node 50 has an empty right side and a left side of height 3. Its left child 20 is taller on the right, so this is LR: rotate left at 20, then right at 50. 35 becomes the root.", (11, 20, "03#deletion-in-avl-trees"), t=bst(50, 20, 70, 10, 35, 30)),
        M("Consider the unbalanced Binary Search Tree shown below. What is the worst-case time complexity of searching for a key in a similarly skewed BST containing n nodes?", ["O(log N)", "O(N log N)", "O(N)", "O(1)"], "C",
          "Every node has one child, so the tree is really a linked list. A search may have to visit all n nodes.", (10, 13, "06#analysis"), t=bst(10, 20, 30, 40, 50)),
        M("In the BST below, where should 25 be inserted?", ["Right child of 40", "Right child of 20", "Left child of 40", "Left child of 10"], "B",
          "25 < 30 go left, 25 > 20 go right, and that spot is empty.", (10, 10, "06#operations"), t=SMALL),
        M("Given the illustrated AVL tree, if key 17 is inserted into this tree, which node becomes unbalanced, and what is the resulting tree structure after rebalancing?", ["Node 10 becomes unbalanced; Single Left Rotation yields root 20", "Node 20 becomes unbalanced; Single Right Rotation yields new root 10", "Node 15 becomes unbalanced; RL Double Rotation yields new root 20", "Node 20 becomes unbalanced; LR Double Rotation yields new root 15"], "D",
          "17 becomes the left child of 18. Going up, 18, 15 and 10 are still within ±1, but 20 now has a left height of 4 and a right height of 2. The path goes left to 10, then right to 15, so it is LR and 15 becomes the root.", (11, 16, "03#insertion-in-avl-trees"), t=bst(20, 10, 30, 4, 15, 28, 3, 13, 18)),
        M("Insert key 55, then delete key 60 using its inorder successor. What is the resulting right subtree root and its left child?", ["(50, 55)", "(60, 50)", "(70, 50)", "(70, 55)"], "C",
          "55 goes to the right of 50. The inorder successor of 60 is 70, so 70 takes its place. Its left child is still 50, and 55 stays below 50. **The quiz's own key said (70, 55), but 55 is the right child of 50, not the left child of 70.** Ask your instructor if you get this one.", (10, 24, "06#deletion"), t=T7),
        M("What is the preorder traversal of the BST below?", ["40, 30, 20", "30, 20, 40", "20, 30, 40", "20, 40, 30"], "B",
          "Preorder visits the node first, then left, then right. 20, 30, 40 is the inorder and 20, 40, 30 is the postorder.", (9, 6, "02#traversals"), t=bst(30, 20, 40)),
        M("The keys [45, 22, 68, 12, 35, 56, 82, 28] are inserted sequentially into an initially empty Binary Search Tree. Which node is the right child of node 22?", ["28", "12", "35", "56"], "C",
          "35 < 45 and 35 > 22, so it goes right of 22. 28 comes later and lands on the left of 35.", (10, 10, "06#operations")),
        M("The keys [40, 20, 60, 10, 30, 50, 70] are inserted sequentially into an initially empty Binary Search Tree (BST). Next, the following recursive method is executed by calling customTraverse(root):", ["10 20 30 40 50 60 70", "20 40 60", "60 40 20", "70 60 50 40 30 20 10"], "C",
          "Right, node, left is a reversed inorder, so the keys are visited from 70 down to 10. The `if` prints only multiples of 20: 60 40 20.", (9, 16, "02#binary-traversals"),
          code="public void customTraverse(Node node) {\n  if (node == null) return;\n  customTraverse(node.right);\n  if (node.val % 20 == 0) {\n    System.out.print(node.val + \" \");\n  }\n  customTraverse(node.left);\n}",
          desc="customTraverse(node) returns if node is null. Otherwise it calls itself on node.right, prints node.val if node.val % 20 == 0, then calls itself on node.left."),
        M("Consider the AVL tree shown below. What is the worst-case time complexity of searching for a key in an AVL tree containing n nodes?", ["O(log n)", "O(1)", "O(N)", "O(n log n)"], "A",
          "Balancing keeps the height at O(log n), and a search follows one path from the root down.", (11, 21, "03#performance-analysis"), t=bst(30, 20, 50, 10, 25, 40, 60)),
        M("Keys 10, 30, and 20 are inserted sequentially into an initially empty AVL tree. What sequence of rotations is performed, and which node becomes the root of the rebalanced tree?", ["Single Right Rotation around 10; new root is 10", "Right Rotation on 30, followed by Left Rotation on 10; new root is 20", "Left Rotation on 30, followed by Right Rotation on 10; new root is 20", "Single Left Rotation around 10; new root is 30"], "B",
          "10 is right-heavy and 30 is left-heavy: the RL case. Rotate right at 30 first, then left at 10. The middle key, 20, becomes the root.", (11, 13, "03#tree-rotations"), dup="rl"),
        M("An algorithm finds the maximum key in a BST by starting at the root and repeatedly following right-child links until it reaches a node with no right child. For a BST with n nodes and height h, what is its worst-case running time?", ["O(1)", "O(log N) for every BST", "O(H), which is O(N) when the tree is skewed", "O(N log N)"], "C",
          "It follows one path down, so it takes at most h steps. O(log n) is only promised when the tree is balanced.", (10, 21, "06#analysis")),
        M("In the BST below, what is the depth of node 10?", ["4", "1", "2", "0"], "C",
          "Depth is the number of ancestors: 20 and 30. The root has depth 0.", (9, 3, "02#terminology"), t=SMALL),
        M("You are given the following traversals of a binary tree:\n**In-order Traversal:** D, B, E, A, F, C, G\n**Level-order Traversal:** A, B, C, D, E, F, G\nWhich of the following is the correct Post-order Traversal of this tree?", ["D, B, E, F, C, G, A", "E, D, B, F, G, C, A", "D, E, B, F, G, C, A", "D, E, B, G, F, C, A"], "C",
          "Level order starts with the root, A. In the inorder, D B E is left of A and F C G is right of it. So B has children D and E, and C has F and G. Postorder does left, right, node.", (9, 7, "02#binary-traversals")),
    ], each=0.5)]


# ------------------------------------------------------------ Quiz 2, the other set (trees, BST and AVL)
def quiz2b():
    b30 = bst(30, 20, 40, 10, 25, 35, 50)
    return [part("Quiz questions", [
        M("Using balance factor height(left) − height(right), a node has left-subtree height 3 and right-subtree height 1. Which statement is correct?", ["BF = −1; balanced", "BF = +2; violates AVL", "BF = +1; balanced", "BF = −2; balanced"], "B",
          "3 − 1 = +2. An AVL node may only have −1, 0 or +1.", (11, 3, "03#avl-tree-properties"), dup="bf"),
        M("Insert 10, 30, 20 into an empty AVL tree. Which rotations are performed and what is the final root?", ["Left at 10; root 30", "Right at 10; root 10", "Left at 30 then right at 10; root 20", "Right at 30 then left at 10; root 20"], "D",
          "The path from 10 goes right to 30, then left to 20: the RL case. Rotate right at 30, then left at 10.", (11, 13, "03#tree-rotations"), dup="rl"),
        M("A BST has root 30, children 20 and 40; node 20 has children 10 and 25; node 40 has children 35 and 50. What is the inorder predecessor of 30?", ["35", "40", "20", "25"], "D",
          "The predecessor is the largest key in the left subtree: go left to 20, then right as far as possible, to 25. Inorder: 10, 20, **25, 30**, 35, 40, 50.", (10, 9, "06#deletion")),
        M("A proper (full) binary tree has 7 internal nodes (including the root). How many leaves does it have?", ["6", "7", "14", "8"], "D",
          "In a proper binary tree, external nodes = internal nodes + 1, so 7 + 1 = 8.", (9, 14, "02#binary")),
        M("What is the time complexity of a full in-order traversal (Not Search) of an AVL tree with n nodes?", ["O(n)", "O(1)", "O(n log n)", "O(log n)"], "A",
          "A traversal visits every node once. O(log n) is for a search, which follows only one path.", (11, 21, "03#performance-analysis"), dup="trav"),
        M("A BST has root 30, children 20 and 40; node 20 has children 10 and 25; node 40 has children 35 and 50. What is the inorder successor of 30?", ["50", "25", "35", "20"], "C",
          "The successor is the smallest key in the right subtree: go right to 40, then left as far as possible, to 35.", (10, 9, "06#deletion")),
        M("What is the time complexity in Big-O notation of running a complete traversal (such as postorder or inorder) on an AVL tree containing n nodes?", ["O(1)", "O(log n)", "O(n log n)", "O(n)"], "D",
          "The order doesn't matter: preorder, inorder and postorder all visit each of the n nodes once.", (11, 21, "03#performance-analysis"), dup="trav"),
        M("A node has left-subtree height 3 and right-subtree height 1. Which statement is correct?", ["BF = −1; AVL-balanced", "BF = +1; AVL-balanced", "BF = −2; AVL-balanced", "BF = +2; AVL violation"], "D",
          "Left minus right is 3 − 1 = +2, which is outside −1 to +1.", (11, 3, "03#avl-tree-properties"), dup="bf"),
        M("A binary tree has 20 nodes. What are its maximum and minimum possible heights?", ["20 and 4", "10 and 4", "19 and 4", "19 and 5"], "C",
          "Tallest: a chain of 20 nodes has height 19. Shortest: fill each level. Height 3 holds at most 15 nodes and height 4 holds up to 31, so 20 nodes need height 4.", (9, 14, "02#binary")),
        M("Insert key 25 into the illustrated BST. Which pair gives its parent and depth?", ["(20, 2)", "(30, 3)", "(30, 2)", "(10, 3)"], "B",
          "40 → 20 → 30, then left of 30. The parent is 30, and 25 has three ancestors, so its depth is 3.", (10, 10, "06#operations"), t=T7),
        M("A binary tree has root 15, left child 9 and right child 20; node 9 has children 5 and 11; node 20 has right child 25. What is its preorder?", ["15, 9, 5, 11, 20, 25", "5, 9, 11, 15, 20, 25", "5, 11, 9, 25, 20, 15", "15, 9, 20, 5, 11, 25"], "A",
          "Node, left, right: 15, then the whole left subtree (9, 5, 11), then the right one (20, 25). The others are inorder, postorder and level order.", (9, 6, "02#traversals")),
        M("In a BST, root 30 has left child 20 and right child 40, both leaves. Which nodes can be deleted without reconnecting any child subtrees?", ["Only 20", "Both 20 and 40", "Only 30", "Only 40"], "B",
          "Leaves have no children, so you just remove them. Deleting 30 means choosing a replacement for it.", (10, 20, "06#deletion")),
    ], each=1)]


# ------------------------------------------------------------ Quiz (251): heaps, hashing and graphs
ADJ = "int[][] adjMatrix = {\n  //0 1 2 3 4 5 6\n  {0,1,0,1,0,0,0}, // 0\n  {1,0,1,0,1,0,0}, // 1\n  {0,1,0,0,0,1,0}, // 2\n  {1,0,0,0,1,0,0}, // 3\n  {0,1,0,1,0,0,0}, // 4\n  {0,0,1,0,0,0,1}, // 5\n  {0,0,0,0,0,1,0}  // 6\n};"

ADJ_WORDS = "Vertices 0 to 6, edges 0-1, 0-3, 1-2, 1-4, 2-5, 3-4, 5-6."


def quiz251():
    return [part("Quiz questions", [
        M("The worst-case runtime for inserting an edge in a adjacency matrix is:", ["O(E)", "O(V)", "O(1)", "O(E+V)"], "C",
          "You set `adj[v][w]` and `adj[w][v]`. Two array writes take constant time, whatever the size of the graph.", (15, 21, "")),
        M("A graph is represented in an edge-list data-structure and has the following edges. (1,2) (1,3) (1,4) (1,5) (1,6) …(1, n). What would be the worst-case time for searching an edge in graph?", ["O(E)", "O(V)", "O(1)", "O(E+V)"], "A",
          "An edge list has no index, so you may have to check every edge. That makes it O(E).", (15, 20, "")),
        M("Given the sequence `[7, 2, 5, 3, 9, 1]`, inserted one by one into a min-heap, what is the final array representation (Assume a 0-based array implementation, i.e., root is at index 0)?", ["[1, 2, 5, 3, 9, 7]", "[1, 3, 2, 7, 9, 5]", "[1, 2, 3, 5, 7, 9]", "[1, 3, 2, 5, 7, 9]"], "B",
          "[7] → [2, 7] → [2, 7, 5] → [2, 3, 5, 7] → [2, 3, 5, 7, 9]. Then 1 swaps with 5 and with 2: [1, 3, 2, 7, 9, 5].", (13, 14, "04#heap-operations")),
        M("An undirected Graph is stored in a Adjacency Matrix given below. Which of the following gives a correct Depth-First-Search starting at 0. Assume when choosing the next vertex, always go for the lowest value.", ["0, 1, 2, 5, 6, 4, 3", "0, 3, 4, 1, 2, 6, 5", "0, 1, 2, 4, 3, 5, 6", "0, 1, 4, 2, 5, 3, 6"], "A",
          "Go as deep as you can: 0 → 1 → 2 → 5 → 6. That is a dead end, so back up to 1, whose next unvisited neighbour is 4, then 3.", (15, 34, ""), code=ADJ, desc=ADJ_WORDS),
        M("For the undirected graph in the previous question, Give the Breadth-First-Search run starting at 0.", ["0, 1, 2, 3, 6, 4, 5", "0, 3, 4, 1, 2, 6, 5", "0, 1, 3, 2, 4, 5, 6", "0, 1, 4, 2, 5, 3, 6"], "C",
          "Level by level: 0, then its neighbours 1 and 3, then 1's new neighbours 2 and 4, then 5, then 6.", (15, 44, ""), code=ADJ, desc=ADJ_WORDS),
        M("A directed graph is stored in an Adjacency List given below. Which of the following gives a correct Depth-First-Search starting at 0. Assume when choosing the next vertex, always go for the Highest value.", ["0, 1, 2, 5, 6, 4, 3", "0, 3, 4, 6, 2, 5, 7", "0, 1, 2, 4, 3, 5, 6", "0, 1, 4, 2, 5, 3, 6"], "B",
          "From 0 the highest neighbour is 3, then 4, 6, 2 and 5. At 5, take 7 (6 is already visited). A full run would then go back to 0 and visit 1 last. The option leaves 1 out, but it is the only one that starts correctly.", (16, 22, ""),
          code="0: 1, 2, 3\n1: 2, 5\n2: 5\n3: 4\n4: 6\n5: 6, 7\n6: 2\n7: -", desc="Edges 0→1, 0→2, 0→3, 1→2, 1→5, 2→5, 3→4, 4→6, 5→6, 5→7, 6→2."),
        M("Hash table T of size 10 uses the hash function h(x) = x % 10. Insert the values: 12, 22, 32, 42. Assuming Linear Probing, how many total collisions will occur?", ["0", "2", "3", "4"], "C",
          "All four hash to 2. 12 gets it, and the other three collide. (This counts keys that collide, as the slides do. The probes are 1 + 2 + 3 = 6.)", (14, 34, "05#linear-probing")),
        M("A hash table of size 11 uses the hash function h(x) = x % 11. If values 11, 22, 33, 44, 55 are inserted using Chaining, what will be the length of the chain at index 0?", ["5", "4", "1", "0"], "A",
          "All five are multiples of 11, so they all go into the chain at index 0.", (14, 30, "05#separate-chaining")),
        M("Using Chaining, insert the keys 17, 29, 31, 42 into a table of size 6 using h(x) = x % 6. Which of the following chains is correct?", ["Index 5: [29, 31]", "Index 1: [17]", "Index 0: [42]", "Index 1: [17, 29]"], "C",
          "17 → 5, 29 → 5, 31 → 1, 42 → 0. So index 5 holds 17 and 29, index 1 holds 31 and index 0 holds 42.", (14, 30, "05#separate-chaining")),
        M("Double Hashing with h1(x) = x % 10 and h2(x) = 7 - (x % 7). Insert 29, 39, 49 in a table of size 10 using Double Hashing. What will be the index of 49?", ["Index 0", "Index 1", "Index 4", "Index 6"], "D",
          "29 → 9. 39 → 9 is taken and h2 = 7 − 4 = 3, so (9 + 3) % 10 = 2. 49 → 9 is taken and h2 = 7 − 0 = 7, so (9 + 7) % 10 = 6. (Index 0 is what linear probing would give 39. The copy we typed this from had index 0 marked, which is wrong.)", (14, 53, "05#advanced")),
        M("If 18, 28, and 38 are inserted into a table of size 10 using linear probing and h(x) = x % 10, then 38 will be placed at index?", ["Index 0", "Index 1", "Index 8", "Index 9"], "A",
          "18 takes 8 and 28 moves to 9. 38 tries 8, then 9, then wraps around to 0.", (14, 37, "05#linear-probing")),
        M("A hash table of size 7 uses h(x) = x % 7. If values 14, 21, 28 are inserted using Linear Probing, which index does 28 go to?", ["0", "1", "3", "2"], "D",
          "All three hash to 0. 14 takes 0, 21 moves to 1 and 28 moves to 2.", (14, 37, "05#linear-probing")),
        M("What happens in linear probing when the load factor becomes close to 1 (i.e., the hash table is nearly full)?", ["Collisions increase", "Collisions decrease", "Search-time remains the same", "memory increases"], "A",
          "With few free slots left, most keys land on a taken one and the clusters get long. That is why the slides resize at N/M ≥ ½.", (14, 41, "05#linear-probing")),
        M("What is the worst-case time complexity of searching for an element in a hash table of size n using linear probing?", ["O(1)", "O(log n)", "O(n)", "O(n log n)"], "C",
          "If the keys form one long cluster, the search may check every slot.", (14, 44, "05#comparison")),
        M("In a hash table of size n, using linear probing assuming uniform distribution of keys, what is the average-case time complexity for inserting a key?", ["O(1)", "O(n)", "O(log n)", "O(n²)"], "A",
          "With keys spread evenly and the table not too full, a free slot is only a few probes away on average.", (14, 41, "05#comparison")),
        M("What is the best-case of time complexity for deleting a key using linear probing?", ["O(1)", "O(log n)", "O(n)", "O(n log n)"], "A",
          "Best case: the key is in its own slot and the next slot is empty, so nothing after it has to be re-inserted.", (14, 43, "05#linear-probing")),
    ], each=1)]


# ------------------------------------------------------------ Final 252
EDGES = [(0, 1), (0, 2), (0, 4), (1, 3), (2, 3), (3, 5), (4, 5), (4, 6), (5, 6), (7, 8), (7, 9), (8, 9)]
NEAR = {v: sorted([b for a, b in EDGES if a == v] + [a for a, b in EDGES if b == v]) for v in range(11)}
SMALLG = "smallG.txt\n11\n12\n" + "\n".join("%d %d" % x for x in EDGES)
G_WORDS = "Graph G has vertices 0 to 10 and edges " + ", ".join("%d-%d" % x for x in EDGES) + "."
KEYS = [15, 26, 37, 48, 59, 70, 81, 92, 4, 13]


def probe(keys, m):
    """Linear probing: (table, [(key, home, slot)])"""
    t, log = [None] * m, []
    for k in keys:
        i = k % m
        while t[i] is not None:
            i = (i + 1) % m
        t[i] = k
        log.append((k, k % m, i))
    return t, log


def probing(m, at, title):
    t, log = probe(KEYS, m)
    lines = "\n".join("%d mod %d = %d%s" % (k, m, h, "" if s == h else ", taken, moves to %d (%d probe%s)" % (s, (s - h) % m, "s" if (s - h) % m > 1 else "")) for k, h, s in log)
    start = "\n".join("%d mod %d = " % (k, m) for k in KEYS) + "\n\n" + "\n".join("Slot %d: " % i for i in range(m))
    done = lines + "\n\n" + "\n".join("Slot %d: %s" % (i, "" if v is None else v) for i, v in enumerate(t))
    groups = [["The ten home slots from h(x) = x mod %d" % m, ["re:" + r"[\s\S]*".join(r"%d\s*mod\s*%d\s*=\s*%d\b" % (k, m, h) for k, h, _ in log)], 2]]
    groups += [["%d goes in slot %d" % (v, i), [r"re:slot\s*%d\s*:\s*%d\b" % (i, v)]] for i, v in enumerate(t) if v is not None]
    model = "```\n%s\n```\n\n%s" % (done, slots(range(m), ["" if v is None else v for v in t]))
    return C(title, 2, groups, model, at, start=start, how="write each home slot, then what ends up in each slot. Leave empty slots blank.")


def counts(m, q, at, model, coll, probes):
    return W(q, 1, [["%d collision%s" % (coll, "" if coll == 1 else "s"), [r"re:\b%d\s*(?:keys?\s*)?collision|collisions?\W*(?:=|:|is|are)?\W*%d\b" % (coll, coll)] + (["re:\\bone\\s*collision"] if coll == 1 else [])],
                    ["%d displacements/probes" % probes, [r"re:\b%d\s*(?:displacement|probe)|(?:probes?|displacements?)\W*(?:=|:|is|are)?\W*%d\b" % (probes, probes)] + (["re:\\b(?:no|zero)\\s*(?:displacement|probe)"] if probes == 0 else [])]],
             model, at, desc="Keys %s, h(x) = x mod %d." % (", ".join(map(str, KEYS)), m) if m else "")


def final252():
    xy = {0: (30, 90), 1: (100, 30), 2: (100, 90), 3: (175, 60), 4: (100, 150), 5: (210, 120), 6: (175, 175), 7: (290, 60), 8: (370, 60), 9: (330, 130), 10: (430, 95)}
    drawing = picture(xy, EDGES, G_WORDS, 460, 200)
    near = lambda v: ", ".join(map(str, NEAR[v]))  # noqa: E731
    row = lambda v: [1 if w in NEAR[v] else 0 for w in range(11)]  # noqa: E731
    draw = C("The file smallG.txt describes an **undirected graph**. The first line is the number of vertices (V), the second is the number of edges (E), and each remaining line is an edge u v.\nUsing the edge list described in smallG.txt, draw the undirected graph G. Clearly label all vertices (0–10) and draw all edges.\nNote: that vertex 10 appears in the vertex count but has no edges.", 2,
             [["Vertex %d joined to %s" % (v, near(v)), [r"re:(?:^|\n)\s*%d\s*:%s\s*\d+(?:[\s,]+\d+){%d}\s*(?:\n|$)" % (v, "".join(r"(?=[^\n]*\b%d\b)" % w for w in NEAR[v]), len(NEAR[v]) - 1)]] for v in range(10)],
             "%s\n\nThree separate pieces: {0, 1, 2, 3, 4, 5, 6}, {7, 8, 9} and 10 on its own. Neighbours of each vertex:\n\n```\n%s\n```" % (drawing, "\n".join("%d: %s" % (v, near(v)) for v in range(11))),
             (15, 19, ""), code=SMALLG, start="\n".join("%d: " % v for v in range(11)), how="draw it on paper, then list the neighbours of each vertex.")
    head = "    0 1 2 3 4 5 6 7 8 9 10"
    matrix = C("Give the adjacency matrix representation of this graph.", 2,
               [["Row %d" % v, [r"re:(?:^|\n)\s*%d\s*:\s*%s\s*(?:\n|$)" % (v, r"[\s,]*".join(map(str, row(v))))]] for v in range(11)],
               "```\n%s\n%s\n```\n\nEach edge gives two 1s, so the matrix is symmetric with 24 ones. Row and column 10 are all 0." % (head, "\n".join("%s: %s" % (v, " ".join(map(str, row(v)))) for v in range(11))),
               (15, 21, ""), desc=G_WORDS, start="\n".join("%d: " % v for v in range(11)), how="type eleven 0s and 1s for each row, columns 0 to 10.")
    order = lambda s: "re:" + r"\D+".join(r"\b%d\b" % x for x in s)  # noqa: E731
    g = part("Question 1, part a: graphs", [
        draw, matrix,
        W("Apply Depth-First Search starting from 0 and give the sequence of the visited vertices.", 1, [["0, 1, 3, 2, 5, 4, 6", [order([0, 1, 3, 2, 5, 4, 6])]]],
          "0, 1, 3, 2, 5, 4, 6, taking the lowest-numbered neighbour first. From 3, go to 2 (a dead end), come back to 3, then 5, 4 and 6. Vertices 7 to 10 can't be reached from 0. Another neighbour order gives another valid DFS; mark yourself if yours is one.", (15, 34, ""), desc=G_WORDS),
        W("Apply Breadth-First Search starting from 0 and give the sequence of the visited vertices.", 1, [["0, 1, 2, 4, 3, 5, 6", [order([0, 1, 2, 4, 3, 5, 6])]]],
          "0, 1, 2, 4, 3, 5, 6, level by level: 0, then its neighbours 1, 2 and 4, then 3 (from 1), then 5 and 6 (from 4). Vertices 7 to 10 can't be reached from 0.", (15, 44, ""), desc=G_WORDS),
    ])
    steps = [("insert(8:A)", "8:A"), ("insert(3:A)", "3:A 8:A"), ("insert(15:A)", "3:A 8:A 15:A"), ("insert(8:B)", "3:A 8:A 15:A 8:B"), ("insert(6:A)", "3:A 6:A 15:A 8:B 8:A"),
             ("1st removeMin() returns", "3:A"), ("heap after 1st removeMin()", "6:A 8:A 15:A 8:B"), ("insert(4:A)", "4:A 6:A 15:A 8:B 8:A"),
             ("2nd removeMin() returns", "4:A"), ("heap after 2nd removeMin()", "6:A 8:A 15:A 8:B")]
    rx = lambda name, items: "re:" + re.escape(name).replace(r"\ ", r"\s*") + r"\s*:\W*" + r"\W+".join(r"%s\W*%s" % tuple(i.split(":")) for i in items.split()) + END  # noqa: E731
    heap = part("Question 1, part b: min-heap", [C(
        "In a priority queue, each item is stored as a pair (priority, id), where:\n• Priority is the key used to order the items in the heap.\n• id is a unique identifier that distinguishes between items that share the same priority.\nPerform the following sequence of operations in order on an initially empty **Binary Min-Heap**. Show:\n• The heap after each operation that modifies it.\n• The value returned by each min() and removeMin() call.\nAssume that elements with equal keys are **not swapped** during insertion or deletion. **Show your Work.**", 4,
        [["%s: %s" % (n, v.replace(" ", ", ")), [rx(n, v)]] for n, v in steps],
        "```\n%s\n```\n\ninsert(8:B): its parent is 8:A, an equal key, so no swap.\n\ninsert(6:A): it lands under 8:A and swaps with it, but not with 3:A.\n\nEach removeMin() moves the last item to the root and sinks it. 8:A swaps with 6:A, then stops, because its child 8:B has an equal key.\n\nThe final heap, by level: 6:A, then 8:A and 15:A, then 8:B under 8:A." % "\n".join("%s: [%s]" % (n, v.replace(" ", ", ")) if "returns" not in n else "%s: %s" % (n, v) for n, v in steps),
        (13, 14, "04#heap-operations"), code="insert(8:A), insert(3:A), insert(15:A), insert(8:B), insert(6:A), removeMin(),\ninsert(4:A), removeMin().",
        start="\n".join(n + ": " for n, _ in steps), how="write the heap in level order, for example [3:A, 8:A].")])
    base = bst(50, 30, 70, 20, 40, 60, 80)
    b35, b75 = bst(50, 30, 70, 20, 40, 60, 80, 35), bst(50, 30, 70, 20, 40, 60, 80, 35, 75)
    b_del = (50, (30, (20, None, None), (35, None, None)), (70, (60, None, None), (80, (75, None, None), None)))
    kids = lambda k, a, b: [r"re:\b%d\s*:\s*left\s*=\s*%d\b\W*right\s*=\s*%d\b" % (k, a, b)]  # noqa: E731
    btree = part("Question 1, part c: binary search tree", [
        C("Given the following sequence of values, **inserted in this order** into an **initially empty** Binary Search Tree:\n50, 30, 70, 20, 40, 60, 80\nBuild & Draw the BST that results from inserting the above values in the given order. Label each node clearly and show the parent–child relationships.", 1,
          [["50 is the root, with children 30 and 70", kids(50, 30, 70)], ["30 has children 20 and 40", kids(30, 20, 40)], ["70 has children 60 and 80", kids(70, 60, 80)]],
          "%s\n\n```\n50: left = 30, right = 70\n30: left = 20, right = 40\n70: left = 60, right = 80\n```" % tree(base), (10, 10, "06#operations"),
          start="50: left = , right = \n30: left = , right = \n70: left = , right = ", how="draw it on paper, then fill in the children."),
        C("Insert the following values into your BST from Part A, one at a time in the order given. Show the final tree the following operations:\n**Insert 35**, **Insert 75**, **Delete 40**", 3,
          [["35 becomes the left child of 40", [r"re:insert 35\W*35 is the\W*left\W*child of\W*40\b"]], ["75 becomes the left child of 80", [r"re:insert 75\W*75 is the\W*left\W*child of\W*80\b"]],
           ["40 has one child, so 35 takes its place under 30", [r"re:delete 40\W*its place is taken by\W*35\b"]]],
          "```\nInsert 35: 35 is the left child of 40\nInsert 75: 75 is the left child of 80\nDelete 40: its place is taken by 35\n```\n\nAfter insert 35:\n\n%s\n\nAfter insert 75:\n\n%s\n\nAfter delete 40 (it has one child, so 30 links straight to 35):\n\n%s" % (tree(b35), tree(b75), tree(b_del)),
          (10, 23, "06#deletion"), desc="Starting tree: " + words(base) + ".", start="Insert 35: 35 is the ____ child of ____\nInsert 75: 75 is the ____ child of ____\nDelete 40: its place is taken by ____", how="draw the three trees on paper, then fill in the blanks."),
    ])
    rec = part("Question 1, part d: recursion", [C(
        "Consider the following getSum method, which takes an integer n and an initial accumulator sum, and recursively returns n + (n−2) + (n−4) + … + sum, stopping when n < 2.\nDo the following:\n• **Trace the execution of getSum(8, 0) step by step.**\n• **What is the maximum depth of the recursion when n = 8?**\n• **How many sums and how many comparisons (n ≥ 2) are made in total?**", 2,
        [["The calls go down to getSum(0, 0)", [r"re:getsum\s*\(\s*6[\s\S]*getsum\s*\(\s*4[\s\S]*getsum\s*\(\s*2[\s\S]*getsum\s*\(\s*0"]], ["The result is 20", [r"re:\b20\b"]],
         ["Maximum depth: 5 calls", [r"re:depth\s*:\D*5\b"]], ["4 sums", [r"re:sums\s*:\D*4\b"]], ["5 comparisons", [r"re:comparisons\s*:\D*5\b"]]],
        "```\nTrace:\ngetSum(8, 0) = 8 + getSum(6, 0)\ngetSum(6, 0) = 6 + getSum(4, 0)\ngetSum(4, 0) = 4 + getSum(2, 0)\ngetSum(2, 0) = 2 + getSum(0, 0)\ngetSum(0, 0) = 0        // 0 < 2, stop\nGoing back up: 0, 2, 6, 12, 20\nResult: 20\n\nMaximum depth: 5\nSums: 4\nComparisons: 5\n```\n\nThe depth counts all five calls on the stack, n = 8, 6, 4, 2 and 0, the way the slides count the calls of factorial. If you count only the recursive calls after the first, it is 4.\n\nEvery call compares n with 2 once, so there are 5 comparisons. The last call returns without adding, so there are 4 sums.",
        (2, 4, "07#complexity"), code="public static int getSum(int n, int sum)\n{\n  if (n < 2)\n    { return sum; }\n  return n + getSum(n - 2, sum);\n}", start="Trace:\n\n\nMaximum depth: \nSums: \nComparisons: ")])
    list13 = "Assuming the same data was inserted in a hash table of size 13, using separate chaining as a collision resolution method, draw the Hash table using **h(x) = x mod 13** on the following keys:\n**15, 26, 37, 48, 59, 70, 81, 92, 4, 13. Show your Calculations.**"
    chain = {i: [k for k in KEYS if k % 13 == i] for i in range(13)}
    pair = lambda i, v: r"re:slot\s*%d\s*:\W*%s%s" % (i, r"(?:26\W+13|13\W+26)" if i == 0 else str(v[0]), END)  # noqa: E731
    count_q = "Identify how many **collisions and displacements/probes** occurred."
    hashing = part("Question 2: hashing", [
        probing(11, (14, 36, "05#linear-probing"), "Suppose you have to store the following values in a hash table, implemented using linear probing. The hash function used was the identity function, **h(x) = x mod 11**.\nAssume that the hash table has a size of 11; insert the following values in this hash table using Linear Probing for collision handling. **Show your calculations.**\n**15, 26, 37, 48, 59, 70, 81, 92, 4, 13**"),
        counts(11, count_q + " (Table of size 11, linear probing.)", (14, 36, "05#linear-probing"), "8 collisions, 36 displacements/probes.\nNine keys hash to 4. The first, 15, gets the slot, and the other eight collide. They move 1, 2, 3, 4, 5, 6, 7 and 8 slots: 36 in total. 13 goes straight into slot 2.\nThis counts as the slides do: a collision is a key whose home slot is taken, and a probe is each extra slot it moves.", 8, 36),
        probing(13, (14, 42, "05#linear-probing"), "Resize the table to **13**, reinsert all values using **h(x) = x mod 13**. Fill the new table using Linear Probing for collision handling:\n**15, 26, 37, 48, 59, 70, 81, 92, 4, 13. Show your Calculations.**"),
        counts(13, count_q + " (Table of size 13, linear probing.)", (14, 54, "05#linear-probing"), "1 collision, 6 displacements/probes.\nOnly 13 collides: its home slot 0 holds 26. Slots 1 to 5 are full too, so it moves 6 slots, to slot 6. Resizing cut 8 collisions to 1.", 1, 6),
        C(list13, 2, [["Slot %d: %s" % (i, " and ".join(map(str, v))), [pair(i, v)]] for i, v in chain.items() if v],
          "```\n%s\n```\n\nCalculations: %s.\n\nThe order inside slot 0 depends on where you insert. The slides' code adds at the front of the chain, which gives 13 → 26." % ("\n".join("Slot %d: %s" % (i, " → ".join(map(str, v))) for i, v in chain.items()), ", ".join("%d mod 13 = %d" % (k, k % 13) for k in KEYS)),
          (14, 30, "05#separate-chaining"), start="\n".join("Slot %d: " % i for i in range(13)), how="write the chain in each slot, for example 5 → 18."),
        counts(13, count_q + " (Table of size 13, separate chaining.)", (14, 56, "05#separate-chaining"), "1 collision, 0 displacements/probes.\n13 collides with 26 at slot 0, but it just joins the chain there. With chaining, a key never moves to another slot.", 1, 0),
    ])
    t9 = bst(8, 3, 10, 1, 6, 14, 4, 7, 13)
    on = ["O(1)", "O(n)", "O(n log n)", "O(n²)"]
    ev = ["O(E)", "O(V)", "O(V+E)", "O(V²)"]
    mcq = part("Question 3: choose the correct answer", [
        M("You are running insertion sort on the array [9, 2, 6, 4, 8]. What would be the run time?", on, "D",
          "The array isn't sorted or nearly sorted, so items keep shifting past larger ones: O(n²). Insertion sort is O(n) only when the array is already in order, or almost.", (6, 28, "09#summary")),
        M("Suppose that Merge Sort is used to sort the array [12, 24, 54, 61, 77, 82, 99]. What is the worst-case time complexity?", on, "C",
          "Merge sort always splits in half and merges, whatever the input. Best, average and worst are all O(n log n).", (7, 13, "09#complexity")),
        M("Suppose you run QuickSort on the array [12, 24, 54, 61, 77, 82, 99] using the first element as pivot every time. What is the worst-case time complexity?", on, "D",
          "The array is already sorted, so the first element is always the smallest. Each partition removes only the pivot: n + (n−1) + … = O(n²).", (8, 22, "08#analysis")),
        M("You are merging two sorted arrays using the standard merge algorithm:\n• Array A: [1, 3, 5]\n• Array B: [2, 4, 6, 8, 10]\nHow many elements are **copied directly without any comparison?**", ["0", "1", "2", "3"], "D",
          "After five comparisons, 1, 2, 3, 4 and 5 are in place and A is empty. The rest of B (6, 8, 10) is copied straight over.", (7, 5, "09#how-it-works")),
        M("A hash table has 10 slots. The hash function maps all keys to **even-numbered slots**. Which feature or issue characterizes the hash table?", ["Faster insertion", "Half the table is never used, causing unnecessary collisions", "Better search performance", "Nothing interesting characterizes it"], "B",
          "Only slots 0, 2, 4, 6 and 8 are ever chosen, so all the keys share five slots. A good hash function uses every slot equally.", (14, 5, "05#hash-functions")),
        M("In a graph, the Edge-list data structure is similar to a singly linked list. The runtime to insert a new edge at the end of the Edge-list is", ev, "A",
          "With no tail pointer, you walk past all E edges to reach the end.", (15, 20, "")),
        M("For the tree below, which of the following will be the run time of the Postorder traversal?", on, "B",
          "Any traversal visits each of the n nodes once.", (9, 7, "02#traversals"), t=t9),
        M("For an undirected graph with V vertices and E edges, how much space does an adjacency matrix require?", ev, "D",
          "The matrix has one cell for every pair of vertices, V × V, however few edges there are.", (15, 21, "")),
        M("What is the time complexity of checking if an edge exists between vertex v and vertex w in an adjacency list?", ["O(1)", "O(V)", "O(E)", "O(degree(v))"], "D",
          "You go through v's own list to look for w. That list has degree(v) entries.", (15, 24, "")),
        M("What is the runtime (Big O notation) for searching the largest element in a Queue?", on, "B",
          "A queue isn't ordered by value, so you have to look at all n elements.", (5, 31, "10#complexity")),
    ], each=0.5)
    ask_o = "\nFind the Big-O notation of your method."
    how_o = "write the Big-O as a comment under your method."
    big = ["Big-O: O(n)", [BIG_ON]]
    code = part("Question 4: write the code", [
        C("Given a Circular Doubly Linked List that stores integer values in a sorted order. Each node in the list consists of the `next`, `prev` pointer(s), and an integer `value`. Write a java method that takes an integer value **X** as a parameter and removes the node containing X from the list. The diagram below shows a list of size 5. Your method should work for a list of size n." + ask_o, 2.5,
          [["A loop that walks the list", [r"re:\b(?:while|for)\b"]], ["Compares each node's value with X", [r"re:value\s*(?:\(\s*\))?\s*[!=]=\s*\w", r"re:[!=]=\s*\w+\.(?:get)?value"]],
           ["The previous node's next skips the removed node", [r"re:\.next\s*=\s*\w+(?:\.\w+)*\.next\b", r"re:setnext\s*\("]], ["The next node's prev skips the removed node", [r"re:\.prev\s*=\s*\w+(?:\.\w+)*\.prev\b", r"re:setprev\s*\("]],
           ["Moves head when the first node is removed", [r"re:(?:head|first)\s*=[^=]"]], big],
          "```\npublic void remove(int x) {\n  if (head == null) return;            // empty list\n  Node cur = head;\n  do {\n    if (cur.value == x) {\n      if (cur.next == cur) {           // the only node\n        head = null;\n      } else {\n        cur.prev.next = cur.next;\n        cur.next.prev = cur.prev;\n        if (cur == head) head = cur.next;\n      }\n      return;\n    }\n    cur = cur.next;\n  } while (cur != head && cur.value <= x);  // sorted: stop once past x\n}\n// Big-O: O(n)\n```\n\nNo node has a null link, so the loop stops when it is back at head. In the worst case X is last or missing, and all n nodes are checked: O(n). Unlinking the node is O(1).",
          (4, 9, "01#doubly-linked"), code="12 <-> 27 <-> 39 <-> 58 <-> 76\n(76.next is 12, and 12.prev is 76)", how=how_o),
        C("A developer was writing code for an integer Queue using linked-list objects (Single-Linked lists). He forgot to define the “tail” pointer in the list. Develop a method to insert the value X at the rear of the queue, given that the head is pointing to the front of the queue." + ask_o, 2.5,
          [["Creates a new node holding X", [r"re:new\s+node"]], ["Handles an empty queue", [r"re:(?:head|front)\s*==\s*null", r"re:null\s*==\s*(?:head|front)", r"re:isempty"]],
           ["Walks from head to the last node", [r"re:(?:while|for)[\s\S]*(?:\.next|getnext)"]], ["Links the last node to the new one", [r"re:\.next\s*=\s*(?:new|\w+\s*;)", r"re:setnext\s*\("]], big],
          "```\npublic void enqueue(int x) {\n  Node node = new Node(x);             // node.next is null\n  if (head == null) {                  // empty queue\n    head = node;\n    return;\n  }\n  Node cur = head;\n  while (cur.next != null) {           // walk to the last node\n    cur = cur.next;\n  }\n  cur.next = node;\n}\n// Big-O: O(n)\n```\n\nWithout a tail pointer, every insert passes all n nodes, so it is O(n). With one, enqueue is O(1), as in the slides' table.",
          (5, 39, "10#queue-implementation"), how=how_o),
        C("A stack S of size 4 and a queue Q of size 4 (fixed size), both of type String, are given. The following is a before and after scenario. Call a set of operations using S and Q to achieve the “after” scenario.", 2.5,
          [["Pops from S", [r"re:s\.pop\s*\("]], ["Enqueues into Q", [r"re:q\.enqueue\s*\("]], ["Dequeues from Q", [r"re:q\.dequeue\s*\("]], ["Pushes onto S", [r"re:s\.push\s*\("]]],
          "```\nQ.enqueue(S.pop());      // Q: Car Bar Cat        S: Hat Mat\nQ.enqueue(S.pop());      // Q: Car Bar Cat Hat    S: Mat\nQ.enqueue(Q.dequeue());  // Q: Bar Cat Hat Car    S: Mat\nS.push(Q.dequeue());     // Q: Cat Hat Car        S: Bar Mat\nS.push(Q.dequeue());     // Q: Hat Car            S: Cat Bar Mat\nQ.enqueue(Q.dequeue());  // Q: Car Hat            S: Cat Bar Mat\nQ.enqueue(S.pop());      // Q: Car Hat Cat        S: Bar Mat\n```\n\nQ is listed front first and S top first. Neither ever holds more than 4 items. Other orders work too. The check only sees whether you used the four operations, so trace yours line by line and mark yourself.",
          (5, 24, "10#queue-operations"), code="BEFORE                          AFTER\nS (top first): Cat, Hat, Mat    S (top first): Bar, Mat\nQ (front first): Car, Bar       Q (front first): Car, Hat, Cat"),
        C("Assume there is a Binary Search Tree (BST) that stores an integer `key` in each node. Write a Java method that takes the root of this BST as a parameter and returns the count of even keys ONLY.\nFor example, if the **input** is this tree, the **output** should be 5 (5 nodes with even keys)." + ask_o, 2.5,
          [["Base case: a null node counts 0", [r"re:==\s*null", r"re:!=\s*null"]], ["Checks for an even key", [r"re:%\s*2\s*(?:==\s*0|!=\s*1|!=\s*0)"]], ["Visits the left subtree", [r"re:\.left|getleft"]], ["Visits the right subtree", [r"re:\.right|getright"]], ["Returns the count", [r"re:\breturn\b[^;]*\w"]], big],
          "```\npublic static int countEven(Node root) {\n  if (root == null) return 0;\n  int me = (root.key % 2 == 0) ? 1 : 0;\n  return me + countEven(root.left) + countEven(root.right);\n}\n// Big-O: O(n)\n```\n\nThe even keys in the example are 8, 10, 6, 14 and 4. BST order says nothing about odd and even, so every node has to be visited once: O(n).",
          (10, 6, "06#implementation"), fig=tree(t9), desc="Tree: " + words(t9) + ".", how=how_o),
    ])
    return [g, heap, btree, rec, hashing, mcq, code]


# What the results page lists under "Concepts to review most": by breakdown section, else by deck.
CONCEPTS = {
    "03#tree-rotations": "AVL rotations", "03#insertion-in-avl-trees": "AVL insertion", "03#avl-tree-properties": "AVL balance factor",
    "03#deletion-in-avl-trees": "AVL deletion", "03#performance-analysis": "AVL running times", "06#deletion": "BST deletion, predecessor and successor",
    "06#operations": "BST search and insert", "06#analysis": "BST height and running time", "06#implementation": "Recursive methods on a BST",
    "02#traversals": "Tree traversals", "02#binary-traversals": "Tree traversals", "02#terminology": "Tree terms: depth and height",
    "02#binary": "Binary tree properties", "05#separate-chaining": "Separate chaining", "05#linear-probing": "Linear probing",
    "05#advanced": "Double hashing", "05#comparison": "Hash table running times", "05#hash-functions": "Hash functions",
    "10#complexity": "Queue running times", "10#queue-implementation": "Linked-list queue", "10#queue-operations": "Stack and queue operations",
}
DECK_CONCEPTS = {2: "Recursion tracing", 4: "Circular doubly linked lists", 6: "Insertion sort", 7: "Merge sort", 8: "Quick sort", 13: "Heap operations"}
GRAPH_CONCEPTS = {19: "Drawing a graph", 20: "Edge lists", 21: "Adjacency matrix", 22: "Depth-first search", 24: "Adjacency lists", 34: "Depth-first search", 44: "Breadth-first search"}


def concept(it):
    deck, slide, place = it["at"]
    return CONCEPTS.get(place) or DECK_CONCEPTS.get(deck) or GRAPH_CONCEPTS[slide]


# ------------------------------------------------------------ the papers
ASK = "Written and code answers are checked for the key points the question asks for, and you can mark them yourself after reading the model answer."
PAPERS = [
    {"key": "q261", "slug": "04-quiz-2-261", "file": "quiz-2-261", "label": "Quiz 2 (261)", "title": "Quiz 2 (261)", "short": "Quiz 2 (261)", "parts": quiz261,
     "meta": [("Date", "28 October 2026"), ("Marks", "10"), ("Questions", "20 MCQ"), ("Covers", "Trees, BST and AVL")],
     "lede": "The real CS210 Quiz 2 from term 261: twenty multiple choice on trees, binary search trees and AVL trees.",
     "note": "On the real quiz, a wrong answer took off half a mark. This page doesn't. Question 12 follows the correct tree, not the quiz's own key; the explanation says why."},
    {"key": "q2b", "slug": "05-quiz-2-trees-bst-avl", "file": "quiz-2-trees-bst-avl", "label": "Quiz 2 (trees set)", "title": "Quiz 2: Trees, BST and AVL", "short": "Quiz 2 · Trees", "parts": quiz2b,
     "meta": [("Questions", "12 MCQ"), ("Covers", "Trees, BST and AVL")],
     "lede": "Another set of CS210 Quiz 2 questions on trees, binary search trees and AVL trees.",
     "note": "The copy we have doesn't show the term or the marks, so each question is worth one mark here. Questions 1 and 8, and 5 and 7, ask the same thing in different words, as in the original."},
    {"key": "q251", "slug": "06-quiz-heaps-hashing-graphs-251", "file": "quiz-heaps-hashing-graphs-251", "label": "Quiz (251)", "title": "Quiz: Heaps, Hashing and Graphs (251)", "short": "Quiz (251)", "parts": quiz251,
     "meta": [("Term", "251"), ("Questions", "16 MCQ"), ("Covers", "Heaps, hash tables and graphs")],
     "lede": "A real CS210 quiz from term 251: sixteen multiple choice on heaps, hash tables and graphs.",
     "note": "The photos don't show the marks, so each question is worth one mark here. The answers were worked out again from the slides."},
    {"key": "f252", "slug": "07-final-252", "file": "final-252", "label": "Final 252", "title": "Final Exam (252)", "short": "Final 252", "parts": final252,
     "meta": [("Date", "12 May 2026"), ("Time", "2 hours"), ("Marks", "40"), ("Covers", "The whole course")],
     "lede": "The real CS210 final from term 252: graphs, a heap, a BST, recursion, hashing, ten multiple choice and four coding questions.",
     "note": "This paper came without a key, so the answers are ours, checked against the slides. " + ASK},
]

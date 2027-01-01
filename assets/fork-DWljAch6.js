const p=`
4eyiI|find|649|8/p7/8/2p1b3/1k6/1P6/PN6/3K4 w - -|b2d3 b4c3 d3e5||||-
0mwYo|find|655|8/8/3b4/3P4/6p1/3K4/3N1k2/8 w - -|d2e4 f2f3 e4d6||||-
2T2Aa|find|678|8/8/3Q4/1B4np/6pk/2K5/8/8 b - -|g5e4 c3d4 e4d6||||-
3OFQj|find|699|8/8/4n2p/6p1/R3K2k/8/8/8 b - -|e6c5 e4f5 c5a4||w||-
27x9J|find|700|8/1p6/2p2k2/8/5N2/2P2Pr1/1PK5/8 w - -|f4h5 f6f5 h5g3||||-
1zMru|find|702|8/pp5p/2p2k2/4n3/7R/8/PPPK3P/8 b - -|e5f3 d2d3 f3h4||||-
49rep|find|702|8/1p2k1p1/1Pp1p2p/p1n5/P7/5PP1/1P3KP1/4R3 b - -|c5d3 f2f1 d3e1||||-
0PS4N|find|716|6k1/p3bpp1/1pp4p/8/1PPnBPP1/P1B5/7P/6K1 b - -|d4e2 g1f2 e2c3||||-
28YxP|find|719|8/8/8/p1p5/1k6/1n1K4/R7/8 b - -|b3c1 d3d2 c1a2||w||-
59DNb|find|719|8/5kp1/p1N4p/1p6/5P2/3b4/P5PP/6K1 w - -|c6e5 f7e6 e5d3||||-
5A5MZ|find|731|r5k1/p5pp/2N5/3rp3/8/3p2P1/3R1P1P/6K1 w - -|c6e7 g8f7 e7d5||||-
3xYVv|find|732|8/2b1k3/6p1/p6p/P3KP2/4N1P1/8/8 w - -|e3d5 e7d7 d5c7||||-
0TCrY|find|735|8/p7/8/P2p1p1K/kPp1b3/2P4P/8/3R4 b - -|e4f3 h5h4 f3d1||||-
2XWrC|find|746|6k1/1p3ppp/3r4/p1nP4/8/1P3B2/P4KPP/2R5 b - -|c5d3 f2e3 d3c1||||-
3iy1R|find|747|8/7p/2b1p1pk/8/p1PQ4/q1P5/5PPP/1B4K1 b - -|a3c1 d4d1 c1d1||w||c6e4/
2nOIQ|find|750|5b1k/2R3p1/1p5p/p7/1P6/P1P5/7K/8 b - -|f8d6 h2g2 d6c7||||-
2W1GC|find|752|4n3/R5pp/3pk3/1p2p1b1/4P3/5P2/PN4PP/6K1 b - -|g5e3 g1f1 e3a7||||-
1ygWe|find|759|3rq1k1/p7/1p5b/2pNpp2/2P3p1/PQ2PbP1/1P1R4/2K1B3 w - -|d5f6 g8f7 f6e8||||-
4oJnR|find|767|4r1k1/pp3N1p/n1p3pB/6N1/2P2Pn1/7P/PP3bK1/3R4 b - -|g4e3 g2f2 e3d1||||-
1UiD0|find|767|7R/2pk3p/7b/8/1P2p2P/3b4/6P1/6K1 w - -|h8h7 d7e6 h7h6||||-
0BovX|find|772|1r6/8/5Rp1/K1P4p/3Pb2k/8/8/8 w - -|f6f4 h4g3 f4e4||||-
17t2T|find|773|2b3k1/p4r1p/1p4pQ/3pR3/3B4/2P1K3/P5qP/8 w - -|e5e8 f7f8 e8f8||w||e3d3/
4tWrb|find|781|2k2r2/pp3Bpp/2p5/8/1P3P2/2N4r/PP2K3/R6n w - -|f7e6 c8b8 e6h3||||f7e8 f7g8 a2a4 b2b3 a1b1 a1f1/e6c8 e6g8 e6f5
2mra7|find|781|8/8/4R2p/3p1p1k/2pP1P1P/2Bn3K/1P6/8 b - -|d3f4 h3g3 f4e6||||-
3S12x|find|805|8/p5k1/1ppN1p2/2Pp4/1P1P2Pr/3K4/P7/8 w - -|d6f5 g7g6 f5h4||||-
0Pmg1|find|806|r1b2b1r/pp3kp1/4pn1p/8/3n4/N5Q1/PPP2PPP/R1B2RK1 b - -|d4e2 g1h1 e2g3||||-
0TFLt|find|807|5k2/4n3/7p/1p2R2P/2pKN3/1rP2P2/8/8 b - -|e7c6 d4d5 c6e5||||-
46TcI|find|811|4r2k/1pp5/7q/Q3p1Nn/4Pn2/1P2RK2/5P2/8 w - -|g5f7 h8h7 f7h6||||/e3d3
1q1P1|find|814|8/1pp3k1/1p1r4/6p1/P2N2P1/1PP2PK1/8/8 w - -|d4f5 g7f6 f5d6||||-
2ZHus|find|816|8/8/8/3pnpk1/7p/4PP2/4N1PK/8 w - -|f3f4 g5f6 f4e5||||-
2HYr8|find|818|8/8/1p6/p6k/2P3Rp/3n1P1K/P7/8 b - -|d3f2 h3h2 f2g4||||-
4FCeF|find|820|8/3k4/8/3P4/2K2p1p/1P1n1B2/8/8 b - -|d3e5 c4d4 e5f3||||-
3KPmt|find|822|1q5k/7r/3p3Q/2p5/3b4/B7/6PP/5R1K w - -|f1f8 b8f8 h6f8||w||h6h5 h2h3 f1f5 f1g1 f1d1/
03xjV|find|822|4N3/7k/4Kp2/7r/5P2/8/8/8 w - -|e8f6 h7g6 f6h5||w||-
0kzn4|find|824|8/8/3R2pk/3P3p/3b4/8/6PK/8 b - -|d4e5 h2h1 e5d6||||-
19Y9p|find|825|8/7p/4k1p1/5N2/6P1/1r5P/7K/8 w - -|f5d4 e6e5 d4b3||||-
0iPLw|find|829|8/6p1/2k2p1p/1p3R2/6PB/5n2/1P4K1/8 b - -|f3h4 g2f1 h4f5||||-
2UcUF|none|831|8/1k1r4/p7/4n2p/1P2N3/P6P/5BPK/8 b - -|e5g4 h3g4||||-
2IK78|find|845|8/5pk1/8/2R5/1rp3n1/2N5/6P1/6K1 w - -|c5g5 g7f6 g5g4||||-
1k99o|find|845|5bk1/1pp5/p1p4p/7N/7P/2BP3b/PPP1KP2/8 b - -|h3g4 f2f3 g4h5||||-
3kZ5j|find|850|r3k1nr/4pp1p/6p1/1N6/8/2P5/b4P1P/R1BK2R1 w kq -|b5c7 e8f8 c7a8||||g1g4/c3c4 f2f4 h2h3 g1h1
1QDkB|find|857|8/3n1p2/3p1np1/5k2/N1P2P2/1P4KP/3R4/8 b - -|f6e4 g3f3 e4d2||||-
2OyVz|find|874|6k1/1R4p1/p4p2/2P4p/3n4/8/r5PP/2R3K1 b - -|d4e2 g1h1 e2c1||||/g7g6 g7g5
3bogE|find|879|8/8/1n2k1p1/7p/1NR2P1P/1r1p2P1/3K4/8 w - -|c4c6 e6f5 c6b6||||-
3dDBv|find|879|1r4k1/5npp/q7/2Pn4/8/1P3Q1P/1K4P1/5R2 w - -|f3f7 g8h8 f7f8 b8f8 f1f8||w||-
2p5QS|find|885|8/4kp2/4p3/7r/3PK1R1/5P2/8/8 b - -|f7f5 e4e3 f5g4||||-
3tKRJ|find|911|r2q4/ppp2Npk/4p3/4p3/4P2n/2PP2P1/PP1Q3K/R7 b - -|h4f3 h2g2 f3d2||||/d8h4 d8d6 g7g5
03Vfo|find|919|r2r2k1/pp2bppp/2N1p3/3q4/3P4/P3B2P/1P3PP1/R2b1RK1 w - -|c6e7 g8h8 e7d5||||-
45z7B|find|923|r7/p3pk2/3q2p1/7p/8/b1P4Q/P4PPP/5RK1 w - -|h3f3 f7g7 f3a8||||-
1dqNW|find|928|8/1p5p/4p3/p2pkpP1/P2Nn3/1P1KP3/1R4PP/6r1 w - -|d4f3 e5d6 f3g1||||b2f2/b2f2
3uwTb|find|934|7k/3n2p1/p3Q2p/8/2Pp4/2qB2PP/P4K2/8 w - -|e6e8 d7f8 e8f8||||f2e2/d3h7
3P573|find|940|2r3bk/3R4/4p2p/4Ppp1/2B1nP2/2BK2P1/1P5P/8 b - -|e4c5 d3d4 c5d7||||-
4BAPp|find|952|3r2k1/2b3pp/p1Q2pq1/2P1pN2/1P3n2/P2r3P/2R2PP1/4R1K1 w - -|f5e7 g8f7 e7g6||||c6a8 f5g7 e1b1/c6d5 a3a4 e1e5 g1h2
3Nxpw|find|952|2r5/4N1pk/p7/4Q1Pp/2p4P/Pp3P2/1P3q2/1K1R4 b - -|f2c2 b1a1 c2d1||||f2c5/
3mPUP|find|953|2r1k2r/pp3ppp/4p2n/3pPb2/q2N1P2/P7/4B1PP/R3QR1K w k -|e2b5 a4b5 d4b5||||a1c1 e1h4 e1c1/
3LEEQ|find|957|8/6pk/7p/3R4/3p2P1/1P1q3P/5RK1/8 b - -|d3e4 g2g3 e4d5||||-
4Tcxf|none|957|r1bb1rk1/1p3p2/p4p1p/3Nq3/2B1P3/8/PP2Q1PP/R4R1K w - -|d5b6 d8b6||||-
0Dh6K|none|959|4rr1k/pBp3p1/7p/2p1np2/2Pp3P/3P2P1/PP3P2/3RR1K1 b - -|e5f3 b7f3||||-
1S2PG|find|963|2rr2k1/1p3pp1/7p/p3pN2/P1b1P3/2bB1R1P/6P1/3R3K w - -|f5e7 g8f8 e7c8||||f5e3 d1b1/
06Bzf|find|964|8/1p2k3/p6R/8/1r4p1/2N5/3K4/8 w - -|c3d5 e7f7 d5b4||||/h6a6
39eLM|find|967|rn1kr3/pp5p/2pbQ1p1/q5N1/8/8/P2N1PPP/4K2R w K -|g5f7 d8c7 e6e8||||-
2diTX|find|968|3b1k2/6p1/p6p/P1p5/3qpN2/Q4P1P/6P1/5K2 w - -|f4e6 f8e8 e6d4||||-
0qNAl|find|968|8/p5bk/6p1/4PpP1/3R4/4p3/P3R1BK/1r6 b - -|g7e5 h2h3 e5d4||||b1b2/e5g3
4Ms8V|find|971|5R2/5pnk/6p1/2r1B1Kp/5P2/1P5P/8/8 b - -|g7e6 g5f6 e6f8||||-
3RljP|find|978|1k3r2/4R3/1p2pN2/2pbP3/3p4/6K1/1PP5/8 w - -|f6d7 b8c8 d7f8||||-
23iG6|find|985|8/8/1B6/4k3/4p1p1/2K3P1/1n3P2/8 b - -|b2a4 c3c2 a4b6||||-
3YA1O|find|987|6k1/6p1/1p5p/1P2p3/6q1/3P1rP1/r4P2/1R1QR1K1 w - -|d1b3 g8h7 b3a2||||-
1ICoj|none|988|1r2r1k1/p4pp1/5b1p/3BNb2/3n1B2/4R1P1/PP3P1P/2R3K1 b - -|d4e2 e3e2||||g7g5
09uk2|find|989|1N6/4k1p1/P2Np2p/r3p3/8/6Pn/4K3/8 w - -|b8c6 e7d6 c6a5||||/c6b8
0g7AA|none|995|1nr3k1/r4p1p/3P2p1/1Bp1b1B1/6n1/1R3NP1/q6P/3Q1RK1 w - -|b5d7 b8d7||||-
1XqkY|find|1010|7Q/p3kp1p/4b3/3B4/4n3/4P3/PPq3PP/RN2R1K1 b - -|c2f2 g1h1 f2e1||||-
2ppox|find|1026|3q4/6pk/1PR3rp/K4Q2/8/8/P7/8 b - -|d8a8 a5b4 a8c6||||-
2NDqe|find|1057|8/7p/4q2k/p5p1/3Q1n2/2P2N2/2P2PP1/6K1 b - -|f4e2 g1f1 e2d4||||-
0mXgh|find|1065|3QR3/p4rpk/1p4qp/2n5/2P2p2/7P/PB3PP1/6K1 b - -|g6b1 g1h2 b1b2||||-
0DRWQ|find|1067|8/p6p/8/2p1kp2/8/P5R1/1qbN4/3RK3 w - -|d2c4 e5f4 c4b2||||g3b3/g3h3
35Udi|find|1077|4Rrk1/p5r1/Pp1p1N1b/2p2p1B/3p1Pn1/1P1P2P1/2P3K1/4R3 b - -|g4f6 e8f8 g8f8||||-
27LEQ|find|1079|8/6p1/p2PB3/4q2P/1p6/1P1R4/P1K5/4k3 b - -|e5e2 c2c1 e2d3||||e5b5/e2e6 e2f2
3hpKV|find|1094|1b2r1k1/3R1ppp/p4q2/1p2p3/8/6PP/PP2QPK1/4R3 b - -|f6c6 e2e4 c6d7||||-
2WwiP|find|1094|5r2/1pp3k1/pbn4p/2q2rp1/3Np3/2P3PP/PPQ3PN/1K1R4 w - -|d4e6 g7h8 e6c5||||c2f2/
3AKSy|none|1095|6k1/p1p3pp/8/2pr4/4Nn2/8/PP4PP/2R3K1 w - -|e4f6 g7f6||||b2b3 g2g3
1qvsQ|find|1097|6k1/4qp2/4p2p/4n1p1/2BQN3/6P1/1r3P1P/4R1K1 b - -|e5f3 g1g2 f3d4||||e7c5 b2d2/e7d7 e7b7 e7a7 f3h4
0ZdLD|find|1098|r4rk1/2pR2p1/p1bb2qp/5p2/4p3/1P2Q3/1BPPNPPP/5RK1 w - -|d7g7 g6g7 b2g7||||-
3TvHg|find|1099|5r2/2prn1kp/5p1q/p7/8/2P2Q1P/1P4P1/2R2RK1 w - -|f3g4 e7g6 g4d7||||-
1EoQM|find|1100|NN6/4pk1p/p5p1/5b2/1q2n3/5Q2/PB3PPP/R4K1R b - -|e4d2 f1g1 d2f3||||/d2b1
0aCQH|find|1104|r5k1/pp3pb1/5Pp1/q7/1n1Q4/BP2P3/P4P2/R3K2R b KQ -|b4c2 e1f1 c2d4||||a5h5/
3Fl9o|find|1104|4rkr1/3q2p1/2p2PQ1/ppP5/3P1N1R/4Bb1P/PP3P1b/1K2R3 b - -|f3e4 g6e4 e8e4||||-
42dA2|find|1108|8/8/4p3/3pkp2/3N4/3KP1P1/5p1r/8 w - -|d4f3 e5d6 f3h2||||-
57ZMf|find|1109|4k3/6R1/1KN1n3/2P3pr/8/8/8/8 w - -|g7e7 e8f8 e7e6||||/c6b8 c6d8
1KvdN|find|1112|2k4r/1pp3p1/p2b1n2/5p2/2Pp2q1/1P3QP1/P1BP1P2/4R1K1 w - -|c2f5 g4f5 f3f5||||-
4zxWW|none|1112|3q1b1k/6p1/1p3p1B/p2p4/3Pn1R1/1P5P/P5QP/7K b - -|e4f2 g2f2||||-
4oRId|find|1123|8/2b2pp1/3kp2p/p1p5/2p2P2/N1r1P2P/R3K1P1/8 w - -|a3b5 d6d7 b5c3||||-
4CBNq|find|1125|1r2q3/6pk/Q6p/p2pP3/3n4/N5P1/5PK1/5R2 w - -|a6d3 e8g6 d3d4||||-
1YvAE|find|1125|1k3r2/pp4p1/4Q2p/n3P3/4q3/8/P5PP/2R4K w - -|e6d6 b8a8 d6f8||||-
2wnnv|find|1131|8/1p3k1p/2p3p1/3p1P2/2p3P1/P4N1r/1PPK4/8 w - -|f3g5 f7f6 g5h3||||-
3U80J|find|1133|8/p6p/4n1p1/3k4/P3N3/3P4/r5P1/4R1K1 w - -|e4c3 d5d4 c3a2||||-
0w5s9|find|1133|6k1/pbR5/6p1/2p3Nn/8/1P1P3P/PBP1r1PK/8 b - -|e2g2 h2h1 h5g3||||-
2OdqO|find|1136|1r1q2k1/p1p2r1p/2Q1R1p1/5p2/8/2P5/P5PP/4R1K1 w - -|e6e8 d8e8 e1e8||||-
1QruD|find|1136|r4kn1/8/2p2pp1/3p4/1q1B4/p3QP2/6P1/4RK2 w - -|d4c5 b4c5 e3c5||||-
1T4Po|find|1140|7r/5pk1/2Brpq2/p6p/8/4Q2P/P4PP1/4R1K1 w - -|e3g3 g7h6 g3d6||||-
4v6hZ|find|1143|r1bqr3/pp3pk1/2pp2p1/8/4PP1P/2N4B/PPPQNn2/2K4R w - -|d2d4 d8f6 d4f2||||h4h5 h3d7 a2a3 h1g1/d4a4 c3d1 b2b3
51pMX|find|1145|r5k1/ppp4p/3p3B/3Pn2N/3Q2p1/1BP2q2/PP3P1K/R4R2 b - -|f3h3 h2g1 e5f3||||f3f8/
3w1mD|find|1146|6R1/p7/2p5/3n4/4N3/2P5/PP2r1p1/2K2k2 w - -|e4g3 f1f2 g3e2||||g8f8/
0LYrl|find|1150|8/8/6R1/p2P2p1/3Bk3/2Pn4/r4PK1/8 b - -|d3f4 g2h2 f4g6||||-
5AHAO|find|1156|3r4/1R4Pk/4b2p/4N3/1P3PPb/2P2K2/8/8 b - -|e6d5 f3e2 d5b7||||-
4gHH8|find|1156|1r6/3r1pk1/4n3/5Qp1/1P6/5P2/6PK/8 w - -|f5e5 f7f6 e5b8||||-
42Ksp|find|1156|4r3/p7/1p6/2p1r1kp/4p3/1P4K1/P1P1RPP1/4R3 w - -|f2f4 e4f3 e2e5||||-
0UgPL|none|1156|2k5/ppq2pp1/2p5/3n2P1/3P1bP1/5Q2/PP3PB1/4BK2 b - -|d5e3 f2e3||||-
0cJHY|find|1157|2kr3r/1p1bq3/p1p1p3/4Ppp1/8/P2BPQPR/1PP2PP1/2KR4 b - -|g5g4 h3h8 g4f3||||d7e8/
09pJq|find|1158|r3k2r/p3qppp/8/2PRP3/5Q2/6P1/PK4P1/7R b kq -|e7b7 b2c3 b7d5||||-
1x0xI|find|1160|1r1q1rk1/3nbppp/2N1p1b1/4P3/8/2N4P/PP2Q1P1/R1B2RK1 b - -|d8b6 g1h2 b6c6||||b8b2/
4tSsa|find|1161|6k1/1p3q1p/4b1p1/5p2/p1N1p3/1P1r4/P3QPPP/1KR5 w - -|c4e5 f7e8 e5d3||||e2h5/
1MuOF|none|1166|r5k1/2p3pp/2b1r3/p2N4/1P6/2P3P1/3R1K2/6R1 w - -|d5e7 e6e7||||-
5BUu2|find|1167|6r1/1kr4p/1p1Q4/p1p3P1/2PpPp2/3P1K2/1Pq5/6RR w - -|d6d5 b7a7 d5g8||||h1h7/
1jrLx|find|1172|5r1k/6bp/5p2/1ppQ2p1/1qP5/5P1P/5BPK/5R2 w - -|f2c5 b4c4 d5c4 b5c4 c5f8||||/d5c6 d5f5 d5d4/
4IgTI|find|1174|6k1/3r1p2/p4Qpp/8/2P5/4R1P1/P3B2q/2K5 b - -|h2g1 c1c2 g1e3||||/g1b1
24iku|none|1174|3r2k1/6pp/p4q2/1p2p3/3n4/4Q1P1/PP3PBP/4R1K1 b - -|d4f3 g2f3||||-
1mMpP|find|1178|1b6/rP3ppk/7p/3pp3/3N4/7P/5PP1/1R4K1 w - -|d4c6 a7b7 b1b7||||-
0WeQr|find|1181|r5k1/5ppp/B1prp3/8/RP1Pn3/P6P/5PP1/3R2K1 b - -|e4c3 d1c1 c3a4||||-
1Wjr9|find|1184|8/pp3pk1/2p2b2/6pQ/3PNp2/1PP4P/q4PP1/6K1 b - -|a2b1 g1h2 b1e4||||-
3nqBs|find|1184|6k1/1pr2p2/p3p1p1/3p2Qp/1P2q3/P4R1P/6PK/8 w - -|g5d8 g8g7 d8c7||||-
5CHqq|find|1192|5rk1/2p1ppbp/1p4p1/3qP3/8/1PQ2N2/rB3PPP/1R2K2R b K -|d5e4 c3e3 e4b1||||a2a3 a2a4/
0SBz9|find|1193|8/pp1k4/2p2R2/4np2/8/1P2P1P1/P4KP1/8 b - -|e5g4 f2f3 g4f6||||-
2xV8R|find|1200|2k5/p1p2p2/2p3p1/Q2q2Pp/8/P7/1P2r3/KR6 w - -|a5a6 c8b8 a6e2||||-
1rDhx|find|1203|4r1k1/p4pp1/1p6/2p4p/5B1P/2q2P2/P5Q1/5RK1 b - -|c3d4 g2f2 d4f4||||-
0luXn|find|1207|4R3/5ppk/7p/5N2/7P/4P1Pn/r7/5K2 b - -|a2f2 f1e1 f2f5||||-
3BtPt|none|1211|r7/4kppp/1p2p3/rP1pP3/2nP4/6P1/5PBP/2R2RK1 b - -|c4e3 f2e3||||-
0pnJ9|find|1212|6k1/R5pp/3Nnp2/P3p3/1r6/3K4/5PPP/8 b - -|b4d4 d3c3 d4d6||||b4b5 b4b7/
0Geio|find|1216|2N5/8/2P3k1/p1b1p2p/6p1/4P1P1/1rr3BR/7K w - -|g2e4 g6f7 e4c2||||-
3m0oy|find|1219|6k1/r5pp/1Qp2p2/4p3/2b1q3/7P/5PP1/1R4K1 w - -|b6b8 g8f7 b8a7||||b6c5 b1b3/
0dIR6|find|1220|r4rk1/5ppp/p1n5/1pRq2b1/3P4/6P1/PP1NB1PP/3Q1RK1 b - -|d5d4 g1h1 d4c5||||g7g6 d5e5 d5c5/d4d6 d4b4
31fUb|find|1223|r2r4/pp2b1kp/1n4p1/1B2p3/1P4p1/P1N1P3/5R1P/5RK1 w - -|f2f7 g7h6 f7e7||||-
49Lzs|find|1225|5k2/p7/1p3q2/2p1p2p/2N1P1n1/2P3P1/PP1Q3P/1K6 b - -|f6f1 b1c2 f1c4||||-
1SRTe|find|1228|1k3r2/pp4p1/2pp2r1/4P3/7b/1BP5/P3K2B/RN3R2 b - -|g6g2 e2d3 f8f1||||-
3SCMx|find|1232|r7/5p2/pq2ppk1/2b4p/1p6/1P5P/P3QPPN/3R2K1 w - -|e2e4 f6f5 e4a8||||-
1zqa0|find|1235|r6k/p5p1/7p/2N2Q2/2n5/8/P3q1PP/5R1K b - -|c4e3 f5f3 e2f1||||e2f3 e2f2/e3c2
3VO4i|find|1236|1Q3bk1/2R2pp1/5n1p/3qpN1P/8/1p2P1P1/1P1r2PK/8 w - -|f5e7 g8h7 e7d5||||-
2SI92|find|1248|r4rk1/pp1n1ppp/4n2q/3N4/5p1P/3B4/PPP3P1/R1BKQ2R b - -|h6h5 e1e2 h5d5||||-
33Wyz|find|1258|N4k1r/pb3p1p/6p1/8/4nP1q/P2B3P/1PP1Q1P1/R4K1R b - -|e4g3 f1e1 g3e2||||-
2B2e3|find|1267|2kr4/ppp2qpr/2np1p2/4p3/4P3/2NPPQR1/PPP5/2K3R1 w - -|f3f5 d8d7 f5h7||||-
2Zd9L|find|1270|r2qr1k1/ppp3p1/6Np/8/1Q6/2NPn2P/PP3B2/2R2RK1 b - -|d8g5 b4g4 e3g4||||-
478Cg|find|1272|r1bqr1k1/p7/1p1p1b2/3P3Q/8/6P1/PP3P1P/4R1K1 w - -|e1e8 d8e8 h5e8||||e1e6/
0d7le|find|1272|6k1/1p2qpp1/pN3bn1/P1pQpN2/4P1Pp/1PP2P1P/6K1/8 b - -|g6f4 g2f2 f4d5||||-
2AQd9|find|1276|4r1k1/3n2bp/1q1Bp1p1/3nP3/2p1Q3/1pP2N2/4BPPP/1R4K1 b - -|d5c3 e4c4 c3b1||||e8e7 d7f8 d5f6/g8f7
30eyx|find|1277|6k1/pq4b1/1p6/5Q2/P1P3P1/5N2/4nPK1/8 w - -|f5e6 g8f8 e6e2||||-
1WK6Z|find|1280|3r4/p1r2pkp/2p3p1/2qp4/8/3B1Q1P/P2K4/5R2 w - -|f3f6 g7g8 f6d8||||d3f5/
4X0Bn|find|1285|8/6k1/2R5/3B2qP/6p1/8/5PK1/8 w - -|c6g6 g5g6 h5g6||||g2h2/
5EdYn|find|1286|8/6p1/3pN1kp/3q1p2/Q3n3/7P/6P1/6K1 w - -|e6f4 g6f6 f4d5||||-
4AXMC|find|1299|5n1k/1Q6/7p/p1ppNr2/1p4Rq/3P3P/PPP3P1/6K1 b - -|h4e1 g1h2 e1e5||||/f8e6
3cWhl|none|1299|2r3k1/4qppp/Q2p4/3PnR2/P3P3/6PP/2r2RBK/8 b - -|e5g4 h3g4||||-
1DWBd|find|1301|3qn1k1/5pb1/4p1p1/2B3P1/2P1p3/1P5Q/5PK1/7R b - -|d8g5 h3g3 g5c5||||-
21b4C|find|1306|8/k2nQ3/1p3P2/3r4/8/8/4K3/8 b - -|d5e5 e2d3 e5e7||||a7b7/
4U6Qb|find|1310|6B1/8/1pN2k2/p2P3p/2r5/1P4K1/P7/8 b - -|c4g4 g3h3 g4g8||||-
0AiSq|find|1314|3r4/pp3k1p/6p1/7n/7Q/2q2P2/5P1P/4R1K1 w - -|h4e7 f7g8 e7d8||||/e1a1
4eIzG|find|1317|6Q1/pp1k4/3q4/8/3n4/8/PP3PB1/2R2RK1 b - -|d4e2 g1h1 d6h6 g2h3 h6h3||w||-
3N9UV|find|1322|rn3rk1/pp2q1np/3bN3/3p1p2/8/2P5/PP3P1P/R2QKBR1 w Q -|g1g7 e7g7 e6g7||||/e1d2
4m1Xa|find|1322|6k1/6p1/Q1p1rp1p/3p2q1/3P4/2Pb1P2/PP4PP/4R1K1 w - -|a6c8 g8h7 c8e6||||-
42f0y|find|1323|r1bqk2r/2p3pp/p1pp4/5P2/P1B5/2P4P/1P3KP1/RNBQ4 b kq -|d8h4 f2g1 h4c4||||g7g6/h8g8
07ZsC|find|1324|4r1k1/pQ4bp/6q1/2p5/2n5/7P/PP4P1/3R1RK1 w - -|b7d5 g8h8 d5c4||||b7f3 a2a3 a2a4 b2b3 g1h1/d5d8 f1f5
4njGe|find|1329|2R1n3/1N3k2/2p1rpp1/1p1p4/p2P1K2/P1PP4/8/8 w - -|b7d8 f7e7 d8e6||||-
2UNUX|find|1332|8/3k4/p2P2p1/4R1P1/1P2p3/4Bp2/P6r/4K3 b - -|h2e2 e1f1 e2e3||||-
46Dzf|find|1335|r4rk1/1RR1Qp2/p3p3/p3n1p1/8/5qP1/PP3P1P/6K1 w - -|e7g5 g8h7 g5e5||||c7c4 c7c2 e7e6 e7d7/b7b4 c7c6 c7c5
3FlAb|find|1336|2r3k1/5pp1/p3q2p/3p4/1p6/1P1P4/4Q1PP/R3NK2 b - -|e6f6 e1f3 f6a1||||-
1nGCZ|find|1339|8/5k1p/5p2/3p1N2/br1Pq3/4PQ1P/6PK/8 w - -|f5d6 f7e7 d6e4||||-
2AnGQ|none|1339|2r2bk1/1b4pp/p2p4/1p1Nn1P1/4P3/4Bn2/PPP2R1P/1K3R2 b - -|f3d2 e3d2||||e5d7 e5g4
04NEC|find|1345|1k5r/1pp3Qp/p7/3r4/3n4/1P6/P4PP1/2R2RK1 b - -|d4e2 g1h1 d5h5||||b7b6 b7b5/c7c5 e2f4
3fN8f|find|1345|8/6pp/5pk1/p5q1/P1N5/1P4QP/2P1r1PK/8 w - -|g3d3 g6f7 d3e2||||-
3uDKT|find|1346|B5k1/p1R2pp1/1p5p/3Npb2/7P/q2PB1P1/5P2/n5K1 w - -|d5e7 g8h8 e7f5||||/c7a7
0hWDC|find|1349|r5k1/1q3ppp/1p2p3/2n5/1P1N4/r3P3/1Q2RPPP/2R3K1 b - -|c5d3 b2a3 a8a3||||a8a7 b7c7 b7c6/
4Ix6C|none|1349|3r2k1/pp3pp1/1n2p2p/q3N3/3P4/P2Q4/1P3PPP/2R3K1 w - -|e5c6 b7c6||||-
3Ntca|none|1354|2r3k1/6pp/p2qp1n1/1p1p4/4n3/P2QP1P1/1P1N1PBP/5RK1 b - -|g6f4 e3f4||||-
3X99J|none|1354|r4rk1/1p3pp1/1q3p1p/p1b5/3N4/1P2P3/P3QPPP/R2R2K1 w - -|d4e6 b6e6||||-
1N2gr|none|1367|3rr1k1/5ppp/p2p4/4nPQ1/5B2/8/PP2q1PP/R4RK1 b - -|e5f3 f1f3||||-
1wYfV|none|1435|r1r3k1/p4pp1/1p2p2p/1N1bP1b1/1P6/8/4QPPP/R5K1 w - -|b5c7 c8c7||||-
2T56T|none|1504|4r1k1/1p1N2p1/p1pbp2p/8/4q3/1Q5P/PPP2rP1/2KR3R w - -|d7f6 g7f6||||h1f1
3S8u2|none|1549|1r1r2k1/7p/p5p1/PpN3q1/1Q1pPp2/5P1b/R5PP/3R2K1 w - -|c5e6 h3e6||||-
4jkih|none|1555|3r4/p2r4/2p2bpk/3b3p/1p2p3/1P2N2P/P1PNRPP1/3R2K1 w - -|e3g4 h5g4||||-
2MRBE|none|1559|2R5/6pk/p1P4p/1p1n4/8/P7/5PKP/2r2B2 b - -|d5e3 f2e3||||-
1FPoE|none|1592|2r1r1k1/Q1p2pp1/p6p/P1pq4/2Np4/5N2/2P2PPP/R5K1 w - -|c4b6 c7b6||||a7b6
40jpv|none|1595|r4rk1/pp3ppp/2np4/3q4/3P1B2/2PQ1R2/PP4PP/R5K1 b - -|c6e5 d4e5||||-
`;export{p as default};

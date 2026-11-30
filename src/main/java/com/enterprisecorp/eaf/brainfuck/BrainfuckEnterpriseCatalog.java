package com.enterprisecorp.eaf.brainfuck;

/**
 * Curated Enterprise Brainfuck programs, including the ill-fated "1 + 1" open-source
 * escape attempt from the original chat log.
 */
public final class BrainfuckEnterpriseCatalog {
    private BrainfuckEnterpriseCatalog() {}

    /**
     * Computes 1 + 1 = 2 on cells 0 and 1, adds ASCII '0' (48 = 6 * 8), and outputs '2'.
     * Because printing ASCII '2' (50) requires dozens of '+' and '-' operations inside loops,
     * this "free open-source escape" incurs outrageous per-sign compliance charges!
     */
    public static final String ESCAPE_CONTRACT_ONE_PLUS_ONE =
            "+>+<"                         // Cell[0] = 1, Cell[1] = 1
            + "[->+<]"                     // Cell[1] = 1 + 1 = 2
            + "++++++[->++++++++<]"        // Add 6 * 8 = 48 (ASCII '0') into Cell[1] -> 50 ('2')
            + ">.";                        // Output '2'

    /**
     * Classic Brainfuck "Hello World!" program.
     */
    public static final String CLASSIC_HELLO_WORLD =
            "++++++++[>++++[>++>+++>+++>+<<<<-]>+>+>->>+[<]<-]"
            + ">>.>---.+++++++..+++.>>.<-.<.+++.------.--------.>>+.>++.";
}

#include <iostream>
#include <vector>
#include <stack>
using namespace std;

vector<int> stockSpan(vector<int>& prices) {
    int n = prices.size();
    vector<int> span(n);
    stack<int> st;  // Stores day indices

    for (int i = 0; i < n; i++) {
        // Remove previous prices <= today's price
        while (!st.empty() && prices[st.top()] <= prices[i]) {
            st.pop();
        }

        // Calculate today's span
        if (st.empty()) {
            span[i] = i + 1;
        } else {
            span[i] = i - st.top();
        }

        // Store today's index
        st.push(i);
    }

    return span;
}

int main() {
    vector<int> prices = {100, 80, 60, 70, 75};

    vector<int> result = stockSpan(prices);

    for (int x : result) {
        cout << x << " ";
    }

    return 0;
}
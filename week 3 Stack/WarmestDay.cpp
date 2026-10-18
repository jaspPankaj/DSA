#include <iostream>
#include <vector>
#include <stack>
using namespace std;

// vector<int> dailyTemperatures(vector<int>& temperatures) {
//     int n = temperatures.size();
//     vector<int> ans(n, 0);
//     stack<int> st;

//     for (int i = n - 1; i >= 0; i--) {
//         while (!st.empty() &&
//                temperatures[st.top()] <= temperatures[i]) {
//             st.pop();
//         }

//         if (!st.empty()) {
//             ans[i] = st.top() - i;
//         }

//         st.push(i);
//     }

//     return ans;
// }

vector <int> dailyTemperatures(vector<int>& temperatures ) {

    int n = temperatures.size();

    vector<int> ans(n , 0);
    stack<int> st;

    for(int i = n - 1; i >= 0 ; i--){

        while(!st.empty() && temperatures[st.top()] <= temperatures[i]){
            st.pop();
        }

        if(!st.empty()){
            ans[i] = st.top() - i;
        }

        st.push(i);


    }
    return ans;
}
int main() {
    vector<int> temperatures = {30, 40, 35, 50, 45};
    vector<int> ans = dailyTemperatures(temperatures);

    for (int i = 0; i < ans.size(); i++) {
        cout << ans[i] << " ";
    }

    return 0;
}



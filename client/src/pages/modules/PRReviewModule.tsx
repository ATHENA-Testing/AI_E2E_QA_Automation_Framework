import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useState } from "react";
import { trpc } from "@/lib/trpc";
import { toast } from "sonner";

export default function PRReviewModule() {
  const [gitConfigId, setGitConfigId] = useState("");
  const [prNumber, setPrNumber] = useState("");

  const reviewPullRequest = trpc.prReview.reviewPullRequest.useMutation();
  const getReviews = trpc.prReview.getReviews.useQuery();

  const handleReview = async () => {
    if (!gitConfigId || !prNumber) {
      toast.error("Please fill in all fields");
      return;
    }
    try {
      await reviewPullRequest.mutateAsync({
        gitConfigId: parseInt(gitConfigId),
        prNumber: parseInt(prNumber),
        reviewTemplate: "comprehensive",
      });
      toast.success("PR review initiated");
      getReviews.refetch();
    } catch (error) {
      toast.error("Failed to review PR");
    }
  };

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-bold">AI PR Review</h1>
        <p className="text-gray-600 mt-2">Analyze pull requests with AI</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Review Pull Request</CardTitle>
          <CardDescription>Initiate an AI-powered code review</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label>Git Config ID</Label>
            <Input type="number" placeholder="Git config ID" value={gitConfigId} onChange={(e) => setGitConfigId(e.target.value)} />
          </div>
          <div className="space-y-2">
            <Label>PR Number</Label>
            <Input type="number" placeholder="PR number" value={prNumber} onChange={(e) => setPrNumber(e.target.value)} />
          </div>
          <Button onClick={handleReview} disabled={reviewPullRequest.isPending}>
            {reviewPullRequest.isPending ? "Reviewing..." : "Review PR"}
          </Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Reviews</CardTitle>
          <CardDescription>Your PR reviews</CardDescription>
        </CardHeader>
        <CardContent>
          {getReviews.isLoading ? (
            <p>Loading...</p>
          ) : getReviews.data && getReviews.data.length > 0 ? (
            <div className="space-y-2">
              {getReviews.data.map((review, idx) => (
                <div key={idx} className="p-3 border rounded-lg">
                  <h3 className="font-semibold">PR #{review.prNumber}</h3>
                  <p className="text-sm text-gray-600">Score: {review.overallScore}/100</p>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-gray-500">No reviews yet</p>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

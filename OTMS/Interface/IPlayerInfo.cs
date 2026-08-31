using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace OTMS.Interface
{
    public class PlayerStatsResponse
    {
        public List<OverAllStats> OverAll { get; set; }
        public List<MatchStats> Matches { get; set; }
        public List<CompetitionStats> Competition { get; set; }
    }

    public class OverAllStats
    {
        public int Playerid { get; set; }
        public string Player { get; set; }
        public string Span { get; set; }
        public string PlayingRole { get; set; }
        public string BattingType { get; set; }
        public string BatType { get; set; }
        public string BowlingType { get; set; }
        public string BowlType { get; set; }
        public int? Mat { get; set; }
        public int? Innings { get; set; }
        public int? BatRuns { get; set; }
        public int? Outs { get; set; }
        public string BatAvg { get; set; }
        public string BatSR { get; set; }
        public string HS { get; set; }
        public int? _30s { get; set; }
        public int? _50s { get; set; }
        public int? _100s { get; set; }
        public int? Bs { get; set; }
        public int? _4s { get; set; }
        public int? _6s { get; set; }
        public string BPD { get; set; }
        public string BPB { get; set; }
        public string BPS { get; set; }
        public string BdryPercentage { get; set; }
        public string FourSixPercentage { get; set; }
        public int? BowlInnings { get; set; }
        public string Overs { get; set; }
        public int? Bowlruns { get; set; }
        public int? BowlBalls { get; set; }
        public int? BowlWkts { get; set; }
        public int? _4w { get; set; }
        public int? _5w { get; set; }
        public string BBI { get; set; }
        public double? BowlAvg { get; set; }
        public double? BowlSR { get; set; }
        public double? Econ { get; set; }
        public int? Forms { get; set; }
    }

    public class MatchStats
    {
        public int Playerid { get; set; }
        public string Player { get; set; }
        public int CompID { get; set; }
        public string CompName { get; set; }
        public int MatchId { get; set; }
        public int? C21MatchId { get; set; }
        public int? C21Playerid { get; set; }
        public string MatchName { get; set; }
        public string Opp { get; set; }
        public string StadiumName { get; set; }
        public string Team { get; set; }
        public string MatchDate { get; set; }
        public int Mat { get; set; }
        public int? Innings { get; set; }
        public string BatRuns { get; set; }
        public int? BatBalls { get; set; }
        public int? Outs { get; set; }
        public string BatAvg { get; set; }
        public string BatSR { get; set; }
        public int? _30s { get; set; }
        public int? _50s { get; set; }
        public int? _100s { get; set; }
        public int? Bs { get; set; }
        public int? _4s { get; set; }
        public int? _6s { get; set; }
        public string BPD { get; set; }
        public string BPB { get; set; }
        public string BPS { get; set; }
        public string BdryPercentage { get; set; }
        public string FourSixPercentage { get; set; }
        public string Overs { get; set; }
        public int? BowlInnings { get; set; }
        public int? Bowlruns { get; set; }
        public int? BowlBalls { get; set; }
        public int? BowlWkts { get; set; }
        public int? _4w { get; set; }
        public int? _5w { get; set; }
        public double? BowlAvg { get; set; }
        public double? BowlSR { get; set; }
        public double? Econ { get; set; }
        public int? Forms { get; set; }
    }
    public class CompetitionStats
    {
        public string Player { get; set; }
        public int CompID { get; set; }
        public string CompName { get; set; }
        public int Mat { get; set; }
        public int? Innings { get; set; }
        public string BatRuns { get; set; }
        public int? BatBalls { get; set; }
        public int? Outs { get; set; }
        public string BatAvg { get; set; }
        public string BatSR { get; set; }
        public int? _30s { get; set; }
        public int? _50s { get; set; }
        public int? _100s { get; set; }
        public int? Bs { get; set; }
        public int? _4s { get; set; }
        public int? _6s { get; set; }
        public string BPD { get; set; }
        public string BPB { get; set; }
        public string BPS { get; set; }
        public string BdryPercentage { get; set; }
        public string FourSixPercentage { get; set; }
        public string Overs { get; set; }
        public int? BowlInnings { get; set; }
        public int? Bowlruns { get; set; }
        public int? BowlBalls { get; set; }
        public int? BowlWkts { get; set; }
        public int? _4w { get; set; }
        public int? _5w { get; set; }
        public double? BowlAvg { get; set; }
        public double? BowlSR { get; set; }
        public double? Econ { get; set; }
        public int? Forms { get; set; }
    }
}

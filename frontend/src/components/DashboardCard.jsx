import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Typography from "@mui/material/Typography";

function DashboardCard({ title, count, icon, color }) {

    return (

        <Card 
            className="dashboard-card"
            sx={{
                background: color,
            }}
        >

            <CardContent>

                <div className="icon-box">
                    {icon}
                </div>

                <Typography 
                    variant="h6"
                    className="card-title"
                >
                    {title}
                </Typography>


                <Typography 
                    variant="h3"
                    className="card-count"
                >
                    {count}
                </Typography>


            </CardContent>

        </Card>

    );
}

export default DashboardCard;